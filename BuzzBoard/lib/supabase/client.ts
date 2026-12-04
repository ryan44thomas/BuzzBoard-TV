'use client'

import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ukokectjxfeoxsnyudrd.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_ncL6hyvsdEKCwBhLCR0BJA_kwUDOyX3'

let browserClient: SupabaseClient | undefined

export function getSupabaseBrowserClient() {
  browserClient ??= createClient(supabaseUrl, supabaseAnonKey)
  return browserClient
}
