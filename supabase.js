import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://pcpuieolelacduvfitrf.supabase.co'

const SUPABASE_ANON_KEY = 'sb_publishable_Wb1d7QrlZLs5hAuxm1ykzQ_8n-bLEjJ'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
)
