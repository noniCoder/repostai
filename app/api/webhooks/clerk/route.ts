import { Webhook } from 'svix';
import { headers } from 'next/headers'
import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

    if(!WEBHOOK_SECRET){
        return NextResponse.json({error : 'No Webhook Secret'}, {status : 500})
    }

    const headerPayload = await headers()
    const svix_id = headerPayload.get('svix-id')
    const svix_timestamp = headerPayload.get('svix-timestamp')
    const svix_signature = headerPayload.get('svix-signature')

    if(!svix_id || !svix_timestamp || !svix_signature){
        return NextResponse.json({error : "Missing Svix Header"}, {status : 400})
    }

    const body = await req.text()

    const wh = new Webhook(WEBHOOK_SECRET)
    let evt: any
    
    try{
        evt = wh.verify(body, {
            'svix-id' : svix_id,
            "svix-timestamp" : svix_timestamp,
            "svix-signature" : svix_signature
        })
    }catch(err){
        console.log("Webhook verification failed", err)
        return NextResponse.json({error : "Invalid Webhook"}, {status : 400})
    }

    if(evt.type === "user.created"){
        const { id, email_addresses } = evt.data
        const email = email_addresses[0]?.email_address

        const { error } = await supabase.from('users').insert([{
                id: id,
                email: email,
                plan: 'free',
                repurpose_count: 0
        }])
        
        if(error){
            console.error('Supabase error' , error)
            return NextResponse.json({error}, {status:500})
        }
        console.log('User saved' , email)
    }
    return NextResponse.json({success : true})
}