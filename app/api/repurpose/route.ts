import Openai, { OpenAI } from 'openai'
import { NextResponse } from 'next/server'
import { error } from 'console'
import { json } from 'stream/consumers'
import { User } from '@clerk/nextjs/server'

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

export async function POST(req:Request) {
    try{
        const{content, niche, tone} = await req.json()

        if(!content){
            return NextResponse.json({error: "No content provided"}, {status:400})
        }

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            response_format : {type: 'json_object'},
            messages:[
                {
                    role: 'system',
                    content: `You are a content repurposing expert for ${niche || 'general'} creators with a ${tone || 'professional'} voice.
          
                    Given content, produce exactly 5 outputs in this JSON format:
                    {
                    "twitter": "1/7 Hook tweet\\n2/7 ...\\n7/7 CTA",
                    "linkedin": "...",
                    "instagram": "...\\n\\n#hashtag1 #hashtag2",
                    "newsletter": "...",
                    "blog_summary": "..."
                    }

                    Rules: 
                    - Twitter: max 280 chars per tweet, numbered 1/N
                    - LinkedIn: start with a bold hook line
                    - Instagram: end with 10-15 hashtags
                    - Newsletter: conversational, first-person tone
                    - Blog summary: exactly 150 words, end with a CTA`
                },
                {
                    role: 'user',
                    content: 'Repurpose this content: ${content}'
                }
            ]
        })
        const result = JSON.parse(completion.choices[0].message.content || '{}')
        return NextResponse.json(result)
    }catch(error){
        console.error("Repurpose error: ", error)
        return NextResponse.json({error: "Failed to repurpose content"}, {status : 500})
    }
}
