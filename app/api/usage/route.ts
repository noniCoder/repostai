import { NextResponse } from "next/server";
import {auth} from '@clerk/nextjs/server'
import { getUsageCount } from "@/lib/usage";
import { supabase } from "@/lib/supabase";

export async function GET() {
    try{
        const {userId} = auth()

        if(!userId){
            return NextResponse.json({error : 'Unauthorized'},{status : 401})
        }

        const count = await getUsageCount(userId)

        const {data} = await supabase.from('users').select('plan, niche, tone').eq('id', userId).single()

        return NextResponse.json({
            count, 
            plan: data?.plan || 'free',
            niche: data?.niche || 'general',
            tone: data?.tone || 'professional'
        })
    }catch(error){
        console.error('Usage error: ', error)
        return NextResponse.json({error: "Failed to get usage"}, {status: 500})
    }
}