import { 
  SignInButton, 
  SignUpButton, 
  UserButton, 
  SignedIn, 
  SignedOut 
} from '@clerk/nextjs'
import Link from 'next/link'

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