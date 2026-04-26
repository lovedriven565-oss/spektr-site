import { Handler } from '@netlify/functions';
import { GoogleAuth } from 'google-auth-library';

function robustParse(input: string, context: string): any {
  console.log(`RobustParse [${context}] - input length: ${input.length}`);
  let raw = input.trim();
  
  if (!raw) return {};

  try {
    // 1. Direct parse (ideal case)
    return JSON.parse(raw);
  } catch (e) {
    console.log(`RobustParse [${context}] - direct parse failed, attempting smart cleanup...`);
    
    try {
      // 2. Handle double-stringified (wrapped in extra quotes)
      if (raw.startsWith('"') && raw.endsWith('"')) {
        const unwrapped = JSON.parse(raw);
        if (typeof unwrapped === 'object') return unwrapped;
        if (typeof unwrapped === 'string') return JSON.parse(unwrapped);
      }

      // 3. Handle escaped quotes but NOT wrapped in outer quotes (e.g. {\"key\":...})
      // We ONLY replace \" with " to avoid breaking \n in keys
      let cleaned = raw.replace(/\\"/g, '"');
      
      // Find actual JSON bounds
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}');
      if (start !== -1 && end !== -1) {
        cleaned = cleaned.substring(start, end + 1);
        return JSON.parse(cleaned);
      }
      
      throw new Error('No JSON object structure found');
    } catch (finalError) {
      const errorMsg = (finalError as Error).message;
      console.error(`RobustParse [${context}] - FAILED:`, errorMsg);
      throw new Error(`[${context}] Parse error: ${errorMsg}`);
    }
  }
}

// Get access token using Service Account credentials
async function getAccessToken(): Promise<string> {
  const credentialsJson = process.env.GOOGLE_CREDENTIALS;
  
  if (!credentialsJson) {
    throw new Error('GOOGLE_CREDENTIALS environment variable is not set');
  }

  try {
    const credentials = robustParse(credentialsJson, 'GOOGLE_CREDENTIALS');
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
    throw new Error(`Auth failed: ${(error as Error).message}`);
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
    let testResult = 'not-run';
    try {
      const testJson = '{\\"test\\": \\"success\\"}';
      const parsed = robustParse(testJson, 'DIAGNOSTIC');
      testResult = parsed.test === 'success' ? 'pass' : 'fail-logic';
    } catch (e) {
      testResult = `fail-parse: ${(e as Error).message}`;
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        status: 'ok',
        service: 'Vertex AI Chat API (Native Netlify Function)',
        version: 'v12-debug-body',
        diagnostic: testResult,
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
    let rawBody = event.body || '';
    console.log('Event raw body:', JSON.stringify(rawBody));
    console.log('Event isBase64Encoded:', event.isBase64Encoded);
    console.log('Event contentType:', event.headers['content-type']);
    
    if (event.isBase64Encoded && rawBody) {
      console.log('Decoding base64 body...');
      try {
        rawBody = Buffer.from(rawBody, 'base64').toString('utf8');
        console.log('Decoded body:', JSON.stringify(rawBody));
      } catch (e) {
        console.error('Base64 decode failed:', (e as Error).message);
      }
    }
    
    if (!rawBody || rawBody === '{}') {
      console.log('Body is empty or default, using empty object');
      rawBody = '{}';
    }
    
    const payload = robustParse(rawBody, 'REQUEST_BODY');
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
        error: 'Internal server error (v12)',
        details: (error as Error).message,
        rawBodySnippet: (event.body || '').substring(0, 100),
        isBase64: event.isBase64Encoded,
        timestamp: new Date().toISOString()
      })
    };
  }
};
