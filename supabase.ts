import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://khbnkqpehkuwxiljzjka.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_w3uNUuhZcyEM2aQ8BUdNJA_bg4F83WW";

export const supabase = createClient(supabaseUrl, supabaseKey);
