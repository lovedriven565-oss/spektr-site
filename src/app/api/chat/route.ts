import { NextRequest, NextResponse } from 'next/server'
import { GoogleAuth } from 'google-auth-library'

// Get access token using Service Account credentials
async function getAccessToken(): Promise<string> {
  const credentialsJson = process.env.GOOGLE_CREDENTIALS
  
  if (!credentialsJson) {
    throw new Error('GOOGLE_CREDENTIALS environment variable is not set')
  }

  try {
    // Parse the service account JSON
    const credentials = JSON.parse(credentialsJson)
    
    // Create auth client from credentials
    const auth = new GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/cloud-platform']
    })
    
    // Get access token
    const client = await auth.getClient()
    const accessToken = await client.getAccessToken()
    
    if (!accessToken.token) {
      throw new Error('Failed to get access token')
    }
    
    return accessToken.token
  } catch (error) {
    console.error('Error getting access token:', error)
    throw new Error('Failed to authenticate with Google Cloud')
  }
}

// Health check for Netlify
export async function GET() {
  return NextResponse.json({ 
    status: 'ok', 
    service: 'Vertex AI Chat API',
    timestamp: new Date().toISOString()
  })
}

export async function POST(req: NextRequest) {
  try {
    const { text, imageBase64, sessionId } = await req.json()

    const projectId = process.env.GOOGLE_CLOUD_PROJECT_ID || 'spectr-site'
    const location = process.env.GOOGLE_CLOUD_LOCATION || 'us'
    const appId = process.env.VERTEX_AI_APP_ID || 'eee91622-f412-4106-970e-8dee5c2f681b'

    if (!projectId || !appId) {
      console.error('Missing env vars:', { projectId, appId })
      return NextResponse.json(
        { error: 'Server configuration error', missing: ['GOOGLE_CLOUD_PROJECT_ID or VERTEX_AI_APP_ID'] },
        { status: 500 }
      )
    }
    
    // Log environment status (without exposing secrets)
    console.log('Environment check:', {
      hasCredentials: !!process.env.GOOGLE_CREDENTIALS,
      credentialsLength: process.env.GOOGLE_CREDENTIALS?.length || 0,
      projectId,
      location,
      appId: appId.substring(0, 8) + '...'
    })

    // Get access token from Service Account
    let accessToken: string
    try {
      accessToken = await getAccessToken()
    } catch (authError) {
      console.error('Authentication error:', authError)
      return NextResponse.json(
        { error: 'Authentication failed', details: (authError as Error).message },
        { status: 500 }
      )
    }

    // Build inputs array according to Vertex AI format
    const inputs: any[] = []
    
    if (imageBase64) {
      inputs.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: imageBase64.replace(/^data:image\/[^;]+;base64,/, '')
        }
      })
    }
    
    if (text) {
      inputs.push({ text })
    }

    if (inputs.length === 0) {
      inputs.push({ text: 'Привет' })
    }

    const requestBody: any = {
      inputs: inputs
    }

    const sessionName = sessionId || `new-session-${Date.now()}`
    const url = `https://ces.googleapis.com/v1beta/projects/${projectId}/locations/${location}/apps/${appId}/sessions/${sessionName}:runSession`
    
    console.log('Sending request to:', url)
    console.log('Request body:', JSON.stringify(requestBody, null, 2))

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })

    const responseText = await response.text()
    console.log('Response status:', response.status)
    console.log('Response body:', responseText.substring(0, 500))

    if (!response.ok) {
      return NextResponse.json(
        { error: 'AI service error', details: responseText, status: response.status },
        { status: response.status }
      )
    }

    const data = JSON.parse(responseText)
    
    // Extract text response from Vertex AI
    let botResponse = 'Извините, не удалось обработать запрос.'
    
    if (data.outputs && data.outputs.length > 0) {
      const output = data.outputs[0]
      if (output.text) {
        botResponse = output.text
      } else if (output.inlineData?.data) {
        botResponse = '[Изображение получено от бота]'
      }
    } else if (data.error) {
      botResponse = `Ошибка: ${data.error.message || 'Неизвестная ошибка'}`
    }

    return NextResponse.json({
      response: botResponse,
      sessionId: sessionName
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: (error as Error).message },
      { status: 500 }
    )
  }
}
