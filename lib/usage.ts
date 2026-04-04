import { supabase } from "./supabase";

export async function getUsageCount(userId:string): Promise<number> {
    const now = new Date()
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

    const {count} = await supabase.from('repurposes').select('*', {count:"exact", head : true}).eq('user_id', userId).gte('created_at', firstOfMonth)

    return count || 0;
} 

export async function getUserPlan(userId : string): Promise<string> {
    const {data} = await supabase.from('users').select('plan').eq('user_id', userId).single()

    return data?.plan || 'free'
}

export const FREE_LIMIT = 5