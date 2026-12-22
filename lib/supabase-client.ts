import { createBrowserClient } from '@supabase/ssr';
import { Database } from '@/types/database';

// Singleton browser client to prevent multiple GoTrueClient instances
let browserClient: ReturnType<typeof createBrowserClient<Database>> | null = null;

export const getBrowserClient = () => {
  if (!browserClient) {
    browserClient = createBrowserClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  }
  return browserClient;
};