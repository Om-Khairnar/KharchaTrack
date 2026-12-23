'use client';

import { useState } from 'react';
import { getBrowserClient } from '@/lib/supabase-client';

interface GmailActionsProps {
  emailSync?: {
    id: string;
    user_id: string;
    email_address: string;
    label_ids?: string[];
    last_synced_at: string | null;
    sync_frequency_minutes?: number;
    enabled: boolean;
    created_at: string;
  } | null;
}

export default function GmailActions({ emailSync }: GmailActionsProps) {
  const [loading, setLoading] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [savedEmail, setSavedEmail] = useState(emailSync?.email_address || '');

  const handleSync = async () => {
    setLoading('sync');
    setMessage('');
    setError('');
    try {
      const supabase = getBrowserClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setError('You must be logged in to sync expenses');
        setLoading(null);
        return;
      }

      // Save the email to sync settings
      const { error: updateError } = await supabase
        .from('email_sync_settings')
        .upsert({
          user_id: user.id,
          email_address: savedEmail || 'user@example.com',
          enabled: true
        });

      if (updateError) {
        setError(updateError.message);
      } else {
        setMessage('Email saved! Expenses will be synced automatically.');
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Sync failed';
      setError(errorMessage);
    } finally {
      setLoading(null);
    }
  };

  const handleAddEmail = async () => {
    if (!savedEmail.trim()) {
      setError('Please enter an email address');
      return;
    }

    setLoading('add');
    setMessage('');
    setError('');
    try {
      const supabase = getBrowserClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setError('You must be logged in to save email');
        setLoading(null);
        return;
      }

      // First check if sync settings exists
      const { data: existingSettings } = await supabase
        .from('email_sync_settings')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (existingSettings) {
        // Update existing settings
        const { error: updateError } = await supabase
          .from('email_sync_settings')
          .update({ email_address: savedEmail })
          .eq('user_id', user.id);

        if (updateError) {
          setError(updateError.message);
        } else {
          setMessage('Email updated successfully!');
        }
      } else {
        // Create new settings
        const { error: insertError } = await supabase
          .from('email_sync_settings')
          .insert({
            user_id: user.id,
            email_address: savedEmail,
            enabled: true
          });

        if (insertError) {
          setError(insertError.message);
        } else {
          setMessage('Email added successfully!');
        }
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Network error';
      setError(errorMessage);
    } finally {
      setLoading(null);
    }
  };

  if (savedEmail) {
    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">📧</span>
          <div>
            <p className="text-gray-700 font-medium">Expense Email: {savedEmail}</p>
            <p className="text-sm text-gray-500">
              Expenses will be tracked from this email
            </p>
          </div>
        </div>
        <button
          onClick={handleSync}
          disabled={loading === 'sync'}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading === 'sync' ? 'Setting up...' : 'Save Email Address'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-gray-700 mb-2">Add an email address to track expenses automatically.</p>
        <p className="text-sm text-gray-500">Enter a transactional email (like purchases, receipts, etc.)</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {message && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg text-sm">
          {message}
        </div>
      )}

      <div className="flex space-x-2">
        <input
          type="email"
          placeholder="your@email.com"
          value={savedEmail}
          onChange={(e) => setSavedEmail(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading === 'add'}
        />
        <button
          onClick={handleAddEmail}
          disabled={loading === 'add'}
          className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading === 'add' ? 'Saving...' : 'Add'}
        </button>
      </div>
    </div>
  );
}