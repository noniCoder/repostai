import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import crypto from 'crypto'
import { error } from "console";

export async function POST(req:Request) {
    try{
        const rawBody = await req.text()
        const signature = req.headers.get('x-signature')
        const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET

        if(!secret){
            return NextResponse.json({error: 'No webhook scret'}, {status:500})
        }

        //verify webhook signature
        const hmac = crypto.createHmac('sha256', secret)
        const digest = hmac.update(rawBody).digest('hex')

        if(signature != digest){
            console.error("Invalid webhook signature")
            return NextResponse.json({error: "Invalid Signature"},{status:401})
        }

        const payload =JSON.parse(rawBody)
        const eventName = payload.meta?.event_name

        //Handle subscription and payment
        if(eventName === 'subscription_created' || eventName === 'order_created'){
            const userEmail = payload.data?.attributes?.user_email
            if(userEmail){
                const {error} = await supabase.from('users').update({plan : 'pro'}).eq('email', userEmail)
                if (error){
                    console.error('Supabase update error :', error)
                    return NextResponse.json({error}, {status:500})
                }
                console.log('✅ User upgraded to Pro: ', userEmail)
            }
        }

        //Handle subscription cancle
        if(eventName === 'subscription_expired'){
            const userEmail = payload.data?.attributes?.user_email
            if(userEmail){
                const {error} = await supabase.from('users').update({plan: 'free'}).eq('email', userEmail)
                if (error){
                    console.error('Supabase update error :', error)
                    return NextResponse.json({error}, {status:500})
                }
                console.log('User reverted to free: ', userEmail)
            }
        }
        return NextResponse.json({success : true})
    }catch(error){
        console.log('Webhook error: ', error)
        return NextResponse.json({error: 'Webhook Failed'}, {status:500})
    }
}