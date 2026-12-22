'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useEffect, useState } from 'react';
import type { Database } from '@/types/database';

export function useSupabase() {
  const [supabase, setSupabase] = useState<ReturnType<typeof createBrowserClient> | null>(null);

  useEffect(() => {
    const client = createBrowserClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    setSupabase(client);
  }, []);

  return supabase;
}

export function useUser() {
  const supabase = useSupabase();
  const [user, setUser] = useState(supabase?.auth.getUser() || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) return;

    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event: string, session: any) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  return { user, loading };
}

export function useSession() {
  const supabase = useSupabase();
  const [session, setSession] = useState(supabase?.auth.getSession() || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) return;

    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setLoading(false);
    };

    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event: string, session: any) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  return { session, loading };
}