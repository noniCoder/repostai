'use client'

import { useState } from 'react'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'

export default function Dashboard() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [outputs, setOutputs] = useState<any>(null)

  const handleRepurpose = async () => {
    if (!input.trim()) return
    setLoading(true)
    try {
      const res = await fetch('/api/repurpose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: input })
      })
      const data = await res.json()
      console.log('API response:', data)
      setOutputs(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('Copied!')
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-gray-800 text-3xl font-bold">RepostAI</h1>
            <p className="text-gray-500">Repurpose your content in 30 seconds</p>
          </div>
          <div className='flex items-center gap-4 '>
            <Link href="/history" className='text-sm text-gray-500 hover:text-gray-800'>
              History
            </Link>
            <UserButton/>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <textarea
            className="w-full text-black h-40 p-4 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Paste your YouTube URL, blog URL, or raw text here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={handleRepurpose}
            disabled={loading || !input.trim()}
            className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '⏳ Repurposing...' : '🚀 Repurpose Now'}
          </button>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 gap-4">
            {[1,2,3,4,5].map((i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        )}

        {/* Input Type Badge */}
        {outputs && !loading && (
          <div className='mb-4 text-sm text-center'>
            <span className='bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium'>
              ✅ Content extracted from: {outputs.inputType === 'youtube' ? '🎥 YouTube' : outputs.inputType === 'url' ? '🌐 Blog/Article' : '📝 Text'}
            </span>
          </div>
        )}  

        {/* Output Cards */}
        {outputs && !loading && (
          <div className="grid grid-cols-1 gap-4">
            {[
              { key: 'twitter', label: '🐦 Twitter Thread' },
              { key: 'linkedin', label: '💼 LinkedIn Post' },
              { key: 'instagram', label: '📸 Instagram Caption' },
              { key: 'newsletter', label: '📧 Newsletter Blurb' },
              { key: 'blog_summary', label: '📝 Blog Summary' },
            ].map(({ key, label }) => (
              <div key={key} className="bg-white text-black rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-lg">{label}</h3>
                  <button
                    onClick={() => copyToClipboard(outputs[key])}
                    className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-gray-700 whitespace-pre-wrap">{outputs[key]}</p>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  )
}