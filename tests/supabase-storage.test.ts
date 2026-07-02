import { describe, expect, it } from 'vitest';
import { isSupabaseConfigured } from '../src/lib/supabase-storage';

describe('Supabase storage activation', () => {
  it('requires both URL and service role key', () => {
    expect(isSupabaseConfigured({} as NodeJS.ProcessEnv)).toBe(false);
    expect(isSupabaseConfigured({ SUPABASE_URL: 'https://example.supabase.co' } as unknown as NodeJS.ProcessEnv)).toBe(false);
    expect(isSupabaseConfigured({
      SUPABASE_URL: 'https://example.supabase.co',
      SUPABASE_SERVICE_ROLE_KEY: 'service-role'
    } as unknown as NodeJS.ProcessEnv)).toBe(true);
  });
});
