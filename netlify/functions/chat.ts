import { Handler } from '@netlify/functions';
import { GoogleAuth } from 'google-auth-library';

// Get access token using Service Account credentials
async function getAccessToken(): Promise<string> {
  const credentialsJson = process.env.GOOGLE_CREDENTIALS;
  
  if (!credentialsJson) {
    throw new Error('GOOGLE_CREDENTIALS environment variable is not set');
  }

  try {
    let raw = credentialsJson.trim();
    console.log('Credentials length:', raw.length);
    console.log('Credentials first 20 chars:', JSON.stringify(raw.substring(0, 20)));
    
    // If it starts with backslash-quote or just quote, it might be double-escaped
    if (raw.startsWith('\\"') || raw.startsWith('"')) {
      console.log('Detected potential escaped string, attempting to clean...');
      try {
        // Try to parse it as a string first to unescape it
        const unescaped = JSON.parse(raw);
        if (typeof unescaped === 'string') {
          raw = unescaped;
        }
      } catch (e) {
        // If that fails, manually strip surrounding quotes and unescape
        raw = raw.replace(/^\\?"|\\?"$/g, '').replace(/\\"/g, '"').replace(/\\\\/g, '\\');
      }
    }

    // Find the first '{' and last '}' to strip any stray characters
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start !== -1 && end !== -1) {
      raw = raw.substring(start, end + 1);
    }

    const credentials = JSON.parse(raw);
    const auth = new GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/cloud-platform']
    });
    
    const client = await auth.getClient();
    const accessToken = await client.getAccessToken();
    
    if (!accessToken.token) {
      throw new Error('Failed to get access token');
    }
    
    return accessToken.token;
  } catch (error) {
    console.error('Error getting access token:', error);
    throw new Error('Failed to authenticate with Google Cloud');
  }
}

export const handler: Handler = async (event, context) => {
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
    'Content-Type': 'application/json'
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  // Health check
  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        status: 'ok',
        service: 'Vertex AI Chat API (Native Netlify Function)',
        version: 'v4-debug',
        timestamp: new Date().toISOString()
      })
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    let body = event.body || '{}';
    console.log('Raw body length:', body.length);
    
    // Extremely robust JSON parsing for the body
    let payload;
    try {
      // First attempt
      payload = JSON.parse(body);
      // Handle double-stringified body
      if (typeof payload === 'string') {
        console.log('Body was double-stringified, parsing again...');
        payload = JSON.parse(payload);
      }
    } catch (e) {
      console.log('Initial body parse failed, attempting cleanup...');
      // Remove potential leading/trailing quotes and unescape
      const cleaned = body.trim().replace(/^"|"$/g, '').replace(/\\"/g, '"');
      payload = JSON.parse(cleaned);
    }
    
    const { text, imageBase64, sessionId } = payload;

    const projectId = process.env.GOOGLE_CLOUD_PROJECT_ID || 'spectr-site';
    const location = process.env.GOOGLE_CLOUD_LOCATION || 'us';
    const appId = process.env.VERTEX_AI_APP_ID || 'eee91622-f412-4106-970e-8dee5c2f681b';

    console.log('Environment check:', {
      hasCredentials: !!process.env.GOOGLE_CREDENTIALS,
      credentialsLength: process.env.GOOGLE_CREDENTIALS?.length || 0,
      projectId,
      location,
      appId: appId.substring(0, 8) + '...'
    });

    if (!process.env.GOOGLE_CREDENTIALS) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'GOOGLE_CREDENTIALS not configured' })
      };
    }

    let accessToken: string;
    try {
      accessToken = await getAccessToken();
      console.log('Successfully obtained access token');
    } catch (authError) {
      console.error('Authentication error:', authError);
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          error: 'Authentication failed',
          details: (authError as Error).message
        })
      };
    }

    const inputs: any[] = [];
    
    if (imageBase64) {
      inputs.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: imageBase64.replace(/^data:image\/[^;]+;base64,/, '')
        }
      });
    }
    
    if (text) {
      inputs.push({ text });
    }

    if (inputs.length === 0) {
      inputs.push({ text: 'Привет' });
    }

    const requestBody = { inputs };
    const sessionName = sessionId || `new-session-${Date.now()}`;
    const url = `https://ces.googleapis.com/v1beta/projects/${projectId}/locations/${location}/apps/${appId}/sessions/${sessionName}:runSession`;
    
    console.log('Sending request to Vertex AI:', url);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    const responseText = await response.text();
    console.log('Vertex AI response status:', response.status);
    console.log('Vertex AI full response:', responseText);

    if (!response.ok) {
      let errorMessage = responseText;
      try {
        const errorData = JSON.parse(responseText);
        errorMessage = errorData.error?.message || responseText;
      } catch (e) {}

      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          error: 'AI service error',
          details: errorMessage,
          googleRawResponse: responseText
        })
      };
    }

    const data = JSON.parse(responseText);
    let botResponse = 'Извините, не удалось обработать запрос.';
    
    if (data.outputs && data.outputs.length > 0) {
      const output = data.outputs[0];
      if (output.text) {
        botResponse = output.text;
      } else if (output.inlineData?.data) {
        botResponse = '[Изображение получено от бота]';
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        response: botResponse,
        sessionId: sessionName
      })
    };

  } catch (error) {
    console.error('Chat API error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Internal server error (v3)',
        details: (error as Error).message,
        timestamp: new Date().toISOString()
      })
    };
  }
};
