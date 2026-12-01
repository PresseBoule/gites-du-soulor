import { createClient } from 'jsr:@supabase/supabase-js@2.49.8';
const defaults={minNights:1,maxNights:366};
export async function loadPublishedBookingRules() {
  try {
    const client=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const {data,error}=await client.from('kv_store_66cb1054').select('value').eq('key','cms:published').maybeSingle();
    if(error)throw error;
    const rules=data?.value?.content?.bookingRules;
    if(!rules)return defaults;
    if(!Number.isInteger(rules.minNights)||!Number.isInteger(rules.maxNights)||rules.minNights<1||rules.maxNights<rules.minNights||rules.maxNights>366)throw Error('Règles invalides');
    return {minNights:rules.minNights,maxNights:rules.maxNights};
  }catch{console.error('Booking rules unavailable');return null;}
}
