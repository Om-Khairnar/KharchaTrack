'use client';

import { useState } from 'react';

interface GmailActionsProps {
  isConnected?: boolean;
  lastSync?: string | null;
}

export default function GmailActions({ isConnected = false, lastSync = null }: GmailActionsProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const handleSync = async () => {
    setLoading('sync');
    try {
      const response = await fetch('/api/gmail/fetch-emails');
      if (response.ok) {
        window.location.reload();
      }
    } catch (err) {
      console.error('Sync failed:', err);
    } finally {
      setLoading(null);
    }
  };

  const handleConnect = async () => {
    setLoading('connect');
    try {
      const response = await fetch('/api/auth/gmail/connect', { method: 'POST' });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error('Failed to connect Gmail:', err);
    } finally {
      setLoading(null);
    }
  };

  if (isConnected) {
    return (
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-700 mb-2">Your Gmail is connected and ready to sync expenses automatically.</p>
          <p className="text-sm text-gray-500">Last sync: {lastSync ? new Date(lastSync).toLocaleDateString() : 'N/A'}</p>
        </div>
        <button
          onClick={handleSync}
          disabled={loading === 'sync'}
          className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading === 'sync' ? 'Syncing...' : 'Sync Now'}
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-700 mb-2">Connect your Gmail account to automatically track expenses from your emails.</p>
        <p className="text-sm text-gray-500">We'll only access your transactional emails.</p>
      </div>
      <button
        onClick={handleConnect}
        disabled={loading === 'connect'}
        className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading === 'connect' ? 'Connecting...' : 'Connect Gmail'}
      </button>
    </div>
  );
}