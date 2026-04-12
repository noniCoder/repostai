'use client'

import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Home(){
  const router = useRouter();

  return(
    <main className='min-h-screen bg-white'>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-4 border-b">
      <h1 className="text-xl font-bold text-black">RepostAI</h1>
      <div className="flex gap-4 items-center">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="text-sm text-gray-600 hover:text-gray-900">
              Sign In
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg">
              Get Started Free
            </button>
          </SignUpButton>
        </SignedOut>
        <SignedIn>
          <button
            onClick={() => router.push('/dashboard')}
            className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            Dashboard
          </button>
          <UserButton />
        </SignedIn>
      </div>
    </nav>

      {/* HERO SECTION */}
      <section className='text-center px-8 py-24 max-w-4xl mx-auto'>
        <div className='inline-block bg-blue-50 text-blue-600 text-sm font-mediumpx-4 py-1 rounded-full mb-6 '>
          ✨ Built for content creators
        </div>
        <h1 className='text-5xl font-bold text-gray-900 mb-6 leading-tight'>
          Turn your Youtube videos into <br /><span className='text-blue-600'>5 platform-ready post</span> in 30 seconds  
        </h1>
        <p className='text-xl text-gray-500 mb-10 max-w-2xl max-auto'>
          Paste any Youtube URL or blog post. Get a Twitter thread, LinkedIn post, Instagram caption, newsletter blurb, and blog summary instantly.
        </p>
        <div className='flex gap-4 justify-center'>
          <SignedOut>
            <SignUpButton mode='modal'>
              <button className='bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700'>
                Start for Free →
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <button onClick={()=> router.push('/dashboard')} className='bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 cursor-pointer'>
              Go to Dashboard →
            </button>
          </SignedIn>
          <a href="#how-it-works" className='border border-gray-300 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50'>
            See how it works
          </a>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id='how-it-works' className='bg-gray-50 px-8 py-24'>
        <div className='max-w-4xl mx-auto'>
          <h2 className='text-3xl font-bold text-center mb-4 text-black'>How it works</h2>
          <p className='text-gray-500 text-center mb-6'>3 simple steps to repurpose your content</p>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {[
              { step: '1', icon: '📋', title: 'Paste your content', desc: 'Paste a YouTube URL, blog URL, or raw text into the input box' },
              { step: '2', icon: '⚡', title: 'AI repurposes it', desc: 'Our AI extracts the content and generates 5 platform-ready formats in seconds' },
              { step: '3', icon: '📤', title: 'Copy and post', desc: 'Copy each output with one click and post directly to your platforms' },
            ].map(({step, icon, title, desc})=> (
              <div key={step} className='bg-white rounded-2xl p-6 shadow-sm text-center'>
                <div className='text-4xl mb-4'>{icon}</div>
                <div className='text-blue-600 font-bold text-sm mb-2'>STEP {step}</div>
                <h3 className='font-semi bold text-lg mb-2 text-black'>{title}</h3>
                <p className='text-gray-500 text-sm'>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className='px-8 py-24'>
        <div className='max-w-4xl mx-auto'>
          <h2 className='text-3xl font-bold text-center mb-4 text-black'>Everything you need</h2>
          <p className='text-gray-500 text-center mb-16'>Stop wasting hours rewriting content for every platform</p>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {[
              { icon: '🎥', title: 'YouTube support', desc: 'Paste any YouTube URL and we automatically extract the transcript' },
              { icon: '📝', title: 'Blog scraping', desc: 'Paste any blog or article URL and we extract the main content' },
              { icon: '🐦', title: 'X threads', desc: 'Properly formatted numbered threads optimized for engagement' },
              { icon: '💼', title: 'LinkedIn posts', desc: 'Professional posts with a strong hook to maximize reach' },
              { icon: '📸', title: 'Instagram captions', desc: 'Punchy captions with 10-15 relevant hashtags included' },
              { icon: '📧', title: 'Newsletter + Blog', desc: 'Conversational newsletter blurb and SEO-friendly blog summary' },
            ].map(({icon, title, desc})=> (
              <div key={title} className='flex gap-4 p-6 border border-gray-100 rounded-2xl hover:shadow-sm'>
                <div className='text-3xl'>{icon}</div>
                  <div>
                    <h3 className='font-semibold mb-1 text-black'>{title}</h3>
                    <p className='text-gray-500 text-sm'>{desc}</p>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className='bg-gray-50 px-8 py-24'>
        <div className='max-w-3xl mx-auto'>
          <h2 className='text-3xl font-bold text-center mb-4 text-black'>Simple pricing</h2>
          <p className='text-gray-500 text-sm mb-6'>Start free, upgrade when you need more</p>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>

            {/* FREE PLAN */}
            <div className='bg-white rounded-2xl p-8 shadow-sm border border-gray-100'>
              <h3 className='text-xl font-bold mb-2 text-black'>Free</h3>
              <p className='text-gray-500 text-sm mb-6'>Perfect for getting started</p>
              <div className='text-4xl font-bold mb-6 text-black'>$0<span className='text-lg text-gray-400'>/mo</span></div>
              <ul className='space-y-3 mb-8'>
                {[
                  '5 repurposes per month',
                  'All 5 output formats',
                  '7 day history',
                  'Community support',
                ].map((f) => (
                  <li key={f} className='flex gap-2 text-sm text-gray-600'>
                    <span className='text-green-500'>✓</span> {f}
                  </li>
                ))}
              </ul>
              <SignUpButton mode='modal'>
                <button className='w-full border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50'>
                  Get started free
                </button>
              </SignUpButton>
            </div>

            {/* PRO PLAN */}
            <div className='bg-blue-600 rounded-2xl p-8 shadow-sm text-white relative'>
              <div className='absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full'>
                POPULAR
              </div>
              <h3 className='text-xl font-bold mb-2'>Pro</h3>
              <p className='text-blue-200 text-sm mb-6'>For serious creators</p>
              <div className='text-4xl font-bold mb-6'>$19<span className='text-lg text-blue-200'>/mo</span></div>
              <ul className='space-y-3 mb-8'>
                {[
                  'Unlimited repurposes',
                  'All 5 output formats',
                  'Unlimited history',
                  'Tone customization',
                  'Priority processing',
                  'Email support',
                ].map((f) => (
                  <li key={f} className='flex gap-2 text-sm text-blue-100'>
                    <span className='text-white'>✓</span> {f}
                  </li>
                ))}
              </ul>
              <SignUpButton mode='modal'>
                <button className='w-full bg-white text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50'>
                  Get started →
                </button>
              </SignUpButton>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className='px-8 py-12 border-t'>
        <div className='max-w-4xl mx-auto flex justify-between items-center'>
          <div>
            <h3 className='font-bold text-lg text-black'>RepostAI</h3>
            <p className='text-gray-500 text-sm'>Turn your content into everywhere content</p>
          </div>
          <p className='text-gray-400 text-sm'>© 2026 RepostAI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}

/*
export default function Home(){  
  return(
    <main className="flex min-h-screen flex-col items-center justify-center p-42">
      <h1 className="text-4xl font-bold mb-8">RepostAI</h1>
      <p className="text-xl mb-8">Turn your YouTube videos into Twitter threads, LinkedIn posts & more in 30 seconds.</p>

      <SignedOut>
        <div className="flex gap-4">
          <SignInButton mode="modal">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">Sign In</button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg">Get Started Free</button>
          </SignUpButton>
        </div>
      </SignedOut>

      <SignedIn>
        <div className='flex flex-col items-center gap-4'>
          <UserButton/>
          <Link 
            href="/dashboard">
            <button className='bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold'>
              Go to Dashboard →
            </button>
          </Link>
        </div>
      </SignedIn>

    </main>
  )
}
*/