import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const url = new URL(request.url);
  const clientId = process.env.GMAIL_CLIENT_ID;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI || 'http://localhost:3000/auth/callback';
  const scope = 'https://www.googleapis.com/auth/gmail.readonly';

  if (!clientId) {
    return NextResponse.json({ error: 'Gmail client ID not configured' }, { status: 500 });
  }

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${encodeURIComponent(scope)}&response_type=code&access_type=offline&prompt=consent`;

  return NextResponse.json({ url: authUrl });
}