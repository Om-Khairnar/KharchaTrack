import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const error = url.searchParams.get('error');

  if (error) {
    return NextResponse.json({ error: 'OAuth error', details: error }, { status: 400 });
  }

  if (!code) {
    return NextResponse.json({ error: 'No authorization code' }, { status: 400 });
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    // Get the current session to find the user
    const { data: { session } } = await supabase.auth.getSession();

    if (!session?.user) {
      // Redirect to auth page for sign-in
      return NextResponse.redirect(new URL('/auth', request.url), 302);
    }

    // Exchange the authorization code for tokens
    const response = await fetch('/api/auth/gmail/exchange', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': session.user.id
      },
      body: JSON.stringify({ code }),
    });

    if (!response.ok) {
      const data = await response.json();
      return NextResponse.json({ error: data.error || 'Failed to exchange code' }, { status: 500 });
    }

    // Redirect to dashboard with success message
    return NextResponse.redirect(new URL('/dashboard?message=gmail_connected', request.url), 302);
  } catch (err: any) {
    console.error('OAuth callback error:', err);
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 });
  }
}