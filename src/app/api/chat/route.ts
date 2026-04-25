import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { text, imageBase64, sessionId } = await req.json()

    const projectId = process.env.GOOGLE_CLOUD_PROJECT_ID
    const location = process.env.GOOGLE_CLOUD_LOCATION || 'us'
    const appId = process.env.VERTEX_AI_APP_ID
    const apiKey = process.env.GOOGLE_CLOUD_API_KEY
    const appVersion = process.env.VERTEX_AI_APP_VERSION || ''
    const deployment = process.env.VERTEX_AI_DEPLOYMENT || ''

    if (!projectId || !appId || !apiKey) {
      console.error('Missing env vars:', { projectId, appId, apiKey: apiKey ? 'exists' : 'missing' })
      return NextResponse.json(
        { error: 'Server configuration error' },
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

    // Build config with session info
    const config: any = {}
    
    if (sessionId) {
      config.session = `projects/${projectId}/locations/${location}/apps/${appId}/sessions/${sessionId}`
    }
    
    if (appVersion) {
      config.appVersion = appVersion
    }
    
    if (deployment) {
      config.deployment = deployment
    }

    const requestBody: any = {
      inputs: inputs
    }
    
    // Only add config if it has properties
    if (Object.keys(config).length > 0) {
      requestBody.config = config
    }

    const url = `https://ces.googleapis.com/v1beta/projects/${projectId}/locations/${location}/apps/${appId}/sessions/${sessionId || 'new-session-' + Date.now()}:runSession`
    
    console.log('Sending request to:', url)
    console.log('Request body:', JSON.stringify(requestBody, null, 2))

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })

    const responseText = await response.text()
    console.log('Response status:', response.status)
    console.log('Response body:', responseText)

    if (!response.ok) {
      return NextResponse.json(
        { error: 'AI service error', details: responseText, status: response.status },
        { status: response.status }
      )
    }

    const data = JSON.parse(responseText)
    
    // Extract text response from Vertex AI - handle different response formats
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
      sessionId: sessionId || data.session?.split('/').pop() || 'unknown'
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
