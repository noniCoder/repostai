import OpenAI from 'openai'
import { NextResponse } from 'next/server'
import {detectInputType, extractYoutubeContent, extractBlogContent} from '@/lib/scraper'
import { supabase } from '@/lib/supabase'
import { auth } from '@clerk/nextjs/server'

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

export async function POST(req:Request) {
    const{content, niche, tone} = await req.json()

    if(!content){
        return NextResponse.json({error: "No content provided"}, {status:400})
    }

    let extractedContent = content
    const inputType = detectInputType(extractedContent)

    try{
        if(inputType === 'youtube'){
        console.log("Extracting Youtube Transcript...")
        extractedContent = await extractYoutubeContent(content)
        }else if(inputType === 'url'){
            console.log("Extracting Blog Content...")
            extractedContent = await extractBlogContent(content)
        }

        console.log('Input type: ' , inputType)
        console.log('Content Length: ', extractedContent.length)
    }catch(extractError: any){
        return NextResponse.json({error: extractError.message, inputType}, {status:500})
    }
    
    try{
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
                content: `Repurpose this content: ${content}`
            }
        ]
    })
        const result = JSON.parse(completion.choices[0].message.content || '{}')

        try{
            const {userId} = auth()
            if(userId) {
                await supabase.from('repurposes').insert([{
                    user_id : userId,
                    input_url : inputType !== 'text' ? content : null,
                    input_text : inputType === 'text' ? content : null,
                    twitter : result.twitter,
                    linkedin : result.linkedin,
                    instagram : result.instagram,
                    newsletter : result.newsletter,
                    blog_summary : result.blog_summary
                }])
            }
        }catch(error){
            console.error('Save Error : ' , error)
        }
        return NextResponse.json({...result, inputType})
    }catch(aiError){
        console.error("Repurpose error: ", aiError)
        return NextResponse.json({
            inputType,
            error: 'AI generation failed - add OpenAI credits to get outputs'
        }, {status : 200})
    }
}
