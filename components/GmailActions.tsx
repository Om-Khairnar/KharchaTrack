'use client';

import { useState } from 'react';
import { getBrowserClient } from '@/lib/supabase-client';

interface GmailActionsProps {
  emailSync?: {
    id: string;
    user_id: string;
    email_address: string;
    enabled: boolean;
  } | null;
}

export default function GmailActions({ emailSync }: GmailActionsProps) {
  const [email, setEmail] = useState(emailSync?.email_address || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleAddEmail = async () => {
    if (!email.trim()) {
      setError('Please enter an email address');
      return;
    }

    setLoading(true);
    setMessage('');
    setError('');

    try {
      const supabase = getBrowserClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setError('You must be logged in');
        return;
      }

      const res = await fetch('/api/sync-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': user.id
        },
        body: JSON.stringify({ email })
      });

      if (res.ok) {
        setMessage('Email saved!');
      } else {
        const data = await res.json();
        setError(data.error || 'Failed');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 px-3 py-2 border rounded"
          disabled={loading}
        />
        <button
          onClick={handleAddEmail}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          {loading ? 'Saving...' : 'Add'}
        </button>
      </div>
      {message && <div className="text-green-600 text-sm">{message}</div>}
      {error && <div className="text-red-600 text-sm">{error}</div>}
    </div>
  );
}