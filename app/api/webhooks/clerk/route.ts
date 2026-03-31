import { supabase } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
    try {
        const paylod = await req.json()
        const { type, data } = paylod;

        if (type == 'user-created') {
            const { id, email_addresses } = data;
            const email = email_addresses[0]?.email_addresses

            const { error } = await supabase.from('users').insert([{
                id: id,
                email: email,
                plan: 'free',
                repurpose_count: 0
            }])

            if (error) {
                console.error('Error saving user:', error)
                return NextResponse.json({ error }, { status: 500 })
            }
        }
        return NextResponse.json({ success: true })
    } catch (err) {
        console.error('Webhook error', err)
        return NextResponse.json({ error: 'Webhook failed' }, { status: 500 })
    }
}