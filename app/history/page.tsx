'use client'

import { useEffect, useState } from "react"
import { useUser } from "@clerk/nextjs"
import { supabase } from "@/lib/supabase"
import Link from 'next/link'

export default function historyPage() {
    const { user } = useUser()
    const [history, setHistory] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [expanded, setExpanded] = useState <string | null >(null)

    useEffect(() => {
        if(user){
            fetchHistory()
        }
    }, [user])

    const fetchHistory = async () =>{
        const {data, error} = await supabase.from('repurposes').select('*').eq('user_id', user?.id).order('created_at', {ascending: false})

        if(error){
            console.error("Error fetching history :", error)
        }else{
            setHistory(data || [])
        }
        setLoading(false)
    }

    const copyToClipboard = (text : string) =>{
        navigator.clipboard.writeText(text)
        alert('Copied !')        
    }

    const formatDate = (dateString : string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month : 'short',
            day : 'numeric',
            year : 'numeric',
            hour : '2-digit',
            minute : '2-digit'
        })
    }

    return(
        <main className="min-h-screen bg-gray-500 p-8">
            <div className="max-w-4xl mx-auto">
                {/* HEADER */}
                <div className="flex justify-center items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">History</h1>
                        <p className="text-gray-500">Your past repurposes</p>
                    </div>
                    <Link href="/dashboard" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">← Back to Dashboard</Link>
                </div>

                {/* LOADING */}
                {loading &&(
                    <div className="grid grid-cols-1 gap-4">
                        {[1,2,3].map((i) => (
                            <div key={i} className="bg-white rounded-xl p-6 shadow-sm animate-pulse">
                                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                                <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                            </div>
                        ))}
                    </div>
                )}

                {/* EMPTY STATE */}
                {!loading && history.length === 0 &&(
                    <div className="bg-white rounded-xl p-12 shadow-sm text-center">
                        <p className="text-4xl mb-4">📭</p>
                        <h3 className="text-xl font-semibold mb-2">No repurposes yet</h3>
                        <p className="text-gray-500 mb-6">Go repurposes some content and it will appear here !</p>
                        <Link href="/dashboard" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
                        Start Repurposing
                        </Link>
                    </div>
                )}
                
                {/* HISTORY LIST */}
                {!loading && history.length > 0 &&(
                    <div className="grid grid-cols-1 gap-4">
                        {history.map((item) => (
                            <div key={item.id} className="bg-white rounded-xl p-6 shadow-sm">

                                {/* Item Header */}
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="font-semibold text-gray-800 truncate max-w-md">
                                            {item.input_url || item.input_text?.slice(0,60) + '...'}
                                        </p>
                                        <p className="text-sm bg-gray-400 mt-1">
                                            {formatDate(item.created_at)}
                                        </p>
                                    </div>
                                    <button
                                        onClick={()=> setExpanded(expanded === item.id ? null : item.id)}
                                        className="text-black text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg"
                                    >
                                        {expanded === item.id ? 'Hide' : 'Output'}
                                    </button>
                                </div>

                                {/* Expanded Output */}
                                {expanded === item.id &&(
                                    <div className="grid grid-cols-1 gap-3 mt-4 border-t pt-4">
                                        {[
                                            { key: 'twitter', label: '🐦 Twitter Thread' },
                                            { key: 'linkedin', label: '💼 LinkedIn Post' },
                                            { key: 'instagram', label: '📸 Instagram Caption' },
                                            { key: 'newsletter', label: '📧 Newsletter Blurb' },
                                            { key: 'blog_summary', label: '📝 Blog Summary' },
                                        ].map(({key, label}) => (
                                            <div key={key} className="bg-gray-50 rounded-lg p-4">
                                                <div className="flex justify-between items-center mb-2">
                                                    <h4 className="font-medium text-sm">{label}</h4>
                                                    <button
                                                        onClick={()=> copyToClipboard(item[key])}
                                                        className="text-black text-xs bg-white border px-2 py-1 rounded"
                                                    >
                                                        Copy
                                                    </button>
                                                </div>
                                                <p className="text-sm text-gray-600 whitespace-pre-wrap">
                                                    {item[key]}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}