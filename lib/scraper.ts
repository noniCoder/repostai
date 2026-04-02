import * as cheerio from 'cheerio'
import { YoutubeTranscript } from 'youtube-transcript'

export function detectInputType(input: string): 'youtube' | 'url' | 'text' {
    if(input.includes('youtube.com/watch') || input.includes('youtu.be/')){
        return 'youtube'
    }
    if(input.startsWith('http://') || input.startsWith('https://')){
        return 'url'
    }
    return 'text'
}

export async function extractYoutubeContent(url : string): Promise<string>{
    try{
        const transcript = await YoutubeTranscript.fetchTranscript(url)
        const text = transcript.map((item : any) => item.text).join(' ').slice(0, 4000)
        return text
    }catch(error){
        throw new Error('Could not extract YouTube transcript. Make sure the video has captions enabled.')
    }
}

export async function extractBlogContent(url:string): Promise<string> {
    try{
        const response = await fetch(url,{
            headers : {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' 
            },
            signal : AbortSignal.timeout(10000)
        })

        if(!response.ok){
            throw new Error(`HTTP error : ${response.status}`)
        }

        const html = await response.text()
        const $ = cheerio.load(html)

        $('script, style, nav, footer, header, aside, .ads, .comments').remove()

        const rawContent = $('article, main, .content, .post-content, .entry-content').text() || $('body').text()
        const cleaned = String(rawContent).replace(/\s+/g, ' ').trim().slice(0,4000)

        return cleaned
    }catch(error){
        throw new Error('Could not extract content from URL. Try pasting the text directly.')
    }
}