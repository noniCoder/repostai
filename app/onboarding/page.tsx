'use client'

import { useState } from "react"
import { useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

const niches = [
    { id: 'tech', label: '💻 Tech' },
    { id: 'fitness', label: '💪 Fitness' },
    { id: 'finance', label: '💰 Finance' },
    { id: 'business', label: '🏢 Business' },
    { id: 'lifestyle', label: '✨ Lifestyle' },
    { id: 'education', label: '📚 Education' },
    { id: 'entertainment', label: '🎭 Entertainment' },
    { id: 'general', label: '🌍 General' },
]

const tones = [
  { id: 'professional', label: '👔 Professional', desc: 'Formal and authoritative' },
  { id: 'casual', label: '😊 Casual', desc: 'Friendly and conversational' },
  { id: 'witty', label: '😄 Witty', desc: 'Fun and humorous' },
  { id: 'inspirational', label: '🌟 Inspirational', desc: 'Motivating and uplifting' },
]

export default function OnBoardingPage(){
    const {user} = useUser()
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [selectedNiche, setSelectedNiche] = useState('')
    const [selectedTone, setSelectedTone] = useState('')
    const [loading, setLoading] = useState(false)

    const handleFinish = async ()=> {
        if(!user) return
        setLoading(true)

        try{
            await supabase.from('users').update({
                niche : selectedNiche || 'general',
                tone: selectedTone || 'professional',
                onboarded : true
            }).eq('id', user.id)

            router.push('/dashboard')
        }catch(error){
            console.error('Onboarding error: ', error)
        }finally{
            setLoading(false)
        }        
    }

    return(
        <main className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
            <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-sm">

                {/* PROGRESS BAT */}
                <div className="flex gap-2 mb-8">
                    {[1,2,3].map((s) => (
                        <div key={s} className={`h-2 flex-1 rounded-full ${s <= step ? 'bg-blue-600' : 'bg-gray-200'}`}/>
                    ))}
                </div>

                {/* Step 1 : Niche */}
                {step ===1 && (
                    <div>
                        <h2 className="text-2xl font-bold mb-2 text-black">What's your niche?</h2>
                        <p className="text-gray-500 mb-6">We'll personalize your content for your audience</p>
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {niches.map(({id, label}) => (
                                <button
                                    key={id}
                                    onClick={()=> setSelectedNiche(id)}
                                    className={`p-4 rounded-xl border-2 text-left text-black font-medium transition-all ${
                                        selectedNiche === id ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={()=> setStep(2)}
                            disabled={!selectedNiche}
                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
                        >
                            Next →
                        </button>
                    </div>
                )}

                {/* Step 2: Tone */}
                {step === 2 && (
                    <div>
                        <h2 className="text-2xl font-bold mb-2 text-black">What's you tone?</h2>
                        <p className="text-gray-500 mb-6">How do you want to sound to your audience?</p>
                        <div className="grid grid-cols-1 gap-3 mb-6">
                            {tones.map(({id, label, desc})=> (
                                <button
                                    key={id}
                                    onClick={()=> setSelectedTone(id)}
                                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                                        selectedTone === id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <div className="font-medium text-black">{label}</div>
                                    <div className="text-sm text-gray-500">{desc}</div>
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={()=> setStep(1)}
                                className="flex border border-gray-300 text-gray-700 py-3 px-2 rounded-xl font-semibold"
                            >
                                ← Back
                            </button>
                            <button
                                onClick={()=> setStep(3)}
                                disabled={!selectedTone}
                                className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
                            >
                                Next →
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 3: ready */}
                { step === 3 && (
                    <div className="text-center">
                        <div className="text-6xl mb-4">🚀</div>
                        <h2 className="text-2xl font-bold text-black mb-2">You're all set!</h2>
                        <p className="text-gray-500 mb-8">
                            Your content will be personalized for <strong>{selectedNiche}</strong> niche with a <strong>{selectedTone}</strong> tone.
                        </p>
                        <div className="bg-gray-50 rounded-xl p-4 mb-8 text-left">
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-500">Niche</span>
                                <span className="font-medium capitalize text-black">{selectedNiche}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Tone</span>
                                <span className="font-medium capitalize text-black">{selectedTone}</span>
                            </div>
                        </div>
                        <button
                            onClick={handleFinish}
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
                        >
                            {loading ? 'Setting up...' : 'Start Repurposing →'}
                        </button>
                    </div>
                )}
            </div>
        </main>
    )
}