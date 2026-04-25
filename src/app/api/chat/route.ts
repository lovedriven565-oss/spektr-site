import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { text, imageBase64, sessionId } = await req.json()

    const projectId = process.env.GOOGLE_CLOUD_PROJECT_ID
    const location = process.env.GOOGLE_CLOUD_LOCATION || 'us'
    const appId = process.env.VERTEX_AI_APP_ID
    const apiKey = process.env.GOOGLE_CLOUD_API_KEY

    if (!projectId || !appId || !apiKey) {
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }

    // Build inputs array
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

    const requestBody = {
      config: {
        app: `projects/${projectId}/locations/${location}/apps/${appId}`,
      },
      inputs: inputs.length > 0 ? inputs : [{ text: text || 'Привет' }]
    }

    const response = await fetch(
      `https://ces.googleapis.com/v1beta/projects/${projectId}/locations/${location}/apps/${appId}/sessions/${sessionId || 'default-session'}:runSession`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Vertex AI error:', errorText)
      return NextResponse.json(
        { error: 'AI service error', details: errorText },
        { status: response.status }
      )
    }

    const data = await response.json()
    
    // Extract text response from Vertex AI
    let botResponse = 'Извините, не удалось обработать запрос.'
    if (data.outputs && data.outputs.length > 0) {
      const output = data.outputs[0]
      if (output.text) {
        botResponse = output.text
      } else if (output.inlineData?.data) {
        botResponse = '[Изображение получено от бота]'
      }
    }

    return NextResponse.json({
      response: botResponse,
      sessionId: sessionId || 'default-session'
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
