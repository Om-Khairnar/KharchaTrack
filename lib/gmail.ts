export interface GmailTransaction {
  id: string;
  threadId: string;
  amount: number;
  currency: string;
  description: string;
  merchant: string;
  date: Date;
  rawContent: string;
}

export interface GmailAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  scope: string[];
}

export const GMAIL_SCOPES = [
  'https://www.googleapis.com/auth/gmail.readonly',
  'https://www.googleapis.com/auth/gmail.labels',
];

export const TRANSACTION_KEYWORDS = [
  'payment',
  'charged',
  'transaction',
  'purchase',
  'invoice',
  'order',
  'payment received',
  'debit',
  'credit',
  'subscription',
  'transfer',
  'refund',
  'cancelled',
  'reversal',
];

export function extractGmailAuthUrl(config: GmailAuthConfig): string {
  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    response_type: 'code',
    scope: config.scope.join(' '),
    access_type: 'offline',
    prompt: 'consent',
    include_granted_scopes: 'true',
  });

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export function parseGmailMessage(message: any): GmailTransaction | null {
  try {
    const payload = message.payload;
    const headers = payload?.headers || [];
    
    const subject = headers.find((h: any) => h.name === 'Subject')?.value || '';
    const dateStr = headers.find((h: any) => h.name === 'Date')?.value || '';
    
    const parts = payload?.parts || [];
    let body = '';
    
    for (const part of parts) {
      if (part.mimeType === 'text/plain') {
        body = part.body?.data ? atob(part.body.data.replace(/-/g, '+').replace(/_/g, '/')) : '';
        break;
      }
      if (part.mimeType === 'text/html' && !body) {
        const html = part.body?.data ? atob(part.body.data.replace(/-/g, '+').replace(/_/g, '/')) : '';
        body = html.replace(/<[^>]*>/g, '');
      }
    }

    const fullText = `${subject} ${body}`.toLowerCase();
    
    const isTransaction = TRANSACTION_KEYWORDS.some(keyword => 
      fullText.includes(keyword.toLowerCase())
    );
    
    if (!isTransaction) {
      return null;
    }

    const amountMatch = fullText.match(/(?:rs|₹|inr|\$|\€|€|usd)\s*[\s,]*([\d,]+\.?\d*)/i) || 
                       fullText.match(/([\d,]+\.?\d*)\s*(?:rs|₹|inr|\$|€|usd)/i);
    
    if (!amountMatch) {
      return null;
    }

    const amountStr = amountMatch[1].replace(/,/g, '');
    const amount = parseFloat(amountStr);
    
    const dateMatch = dateStr ? new Date(dateStr) : new Date();

    return {
      id: message.id,
      threadId: message.threadId,
      amount,
      currency: 'INR',
      description: subject,
      merchant: extractMerchant(subject, body) || 'Unknown',
      date: dateMatch,
      rawContent: `${subject} ${body}`,
    };
  } catch (error) {
    console.error('Error parsing Gmail message:', error);
    return null;
  }
}

function extractMerchant(subject: string, body: string): string | null {
  const patterns = [
    /(?:from|by|from\s+)\s+([a-z\s&\-\.]+?)(?:\s+payment|\s+charged|\sinr|\$|€)/i,
    /(?:order\s+for|purchase\s+from)\s+([a-z\s&\-\.]+?)(?:\s+on|\s+at|\s*\.|\s*\$)/i,
    /([a-z][a-z\s&\-\.]{3,30})(?:\.in|com|net|org|co|\s+(?:payment|charged))/i,
  ];

  for (const pattern of patterns) {
    const match = subject.match(pattern) || body.match(pattern);
    if (match) {
      return match[1].trim();
    }
  }

  return null;
}

export async function fetchGmailMessages(
  accessToken: string, 
  query: string = 'is:inbox',
  maxResults: number = 100
): Promise<any[]> {
  try {
    const response = await fetch(
      `https://gmail.googleapis.com/gmail/v1/users/me/messages?q=${encodeURIComponent(query)}&maxResults=${maxResults}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch messages: ${response.status}`);
    }

    const data = await response.json();
    const messages = data.messages || [];

    const detailedMessages = await Promise.all(
      messages.map(async (msg: any) => {
        const msgResponse = await fetch(
          `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=FULL`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        
        if (!msgResponse.ok) {
          return null;
        }
        
        return msgResponse.json();
      })
    );

    return detailedMessages.filter(Boolean);
  } catch (error) {
    console.error('Error fetching Gmail messages:', error);
    throw error;
  }
}

export async function refreshAccessToken(refreshToken: string): Promise<{ access_token: string; expires_in: number }> {
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: process.env.GMAIL_CLIENT_ID!,
      client_secret: process.env.GMAIL_CLIENT_SECRET!,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to refresh token: ${response.status}`);
  }

  return response.json();
}

export function getGmailAuthUrl(): string {
  const clientId = process.env.GMAIL_CLIENT_ID;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || 'http://localhost:3000/auth/callback';
  const scope = [
    'https://www.googleapis.com/auth/gmail.readonly',
    'https://www.googleapis.com/auth/gmail.labels',
  ].join(' ');

  const params = new URLSearchParams({
    client_id: clientId!,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope,
    access_type: 'offline',
    prompt: 'consent',
  });

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}