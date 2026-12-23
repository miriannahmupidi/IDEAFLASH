import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://pcpuieolelacduvfitrf.supabase.co'

const SUPABASE_ANON_KEY = 'sb_publishable_EQSR2cQB279Ra9_1A2FbXg_nj838JqQ'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
)