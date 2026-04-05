'use client'

interface UpgradeModalPops{
    isOpen : boolean
    onClose: ()=> void
}

export function UpgradeModal({isOpen , onClose}: UpgradeModalPops){
    if(!isOpen) return null

    const checkoutUrl = process.env.NEXT_PUBLIC_LEMONSQUEEZY_CHECKOUT_URL

    return(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
            <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4 shadow-2xl">
                
                {/* HEADER */}
                <div className="text-center mb-6">
                    <p className="text-4xl mb-2">🚀</p>
                    <h2 className="text-2xl font-bold mb-2">Upgrade to Pro</h2>
                    <p className="text-gray-500">You've used all your free repurposes this month</p>
                </div>

                {/* FEATURES */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6">
                    <h3 className="font-semibold mb-3">Pro includes:</h3>
                    <ul className="space-y-2">
                        {[
                            '✅ Unlimited repurposes',
                            '✅ Unlimited history',
                            '✅ Priority processing',
                            '✅ Email support',
                        ].map((feature) => (
                            <li key={feature} className="text-sm text-gray-700">{feature}</li>
                        ))}
                    </ul>
                </div>

                {/* PRICE */}
                <div className="text-center mb-6">
                    <p className="text-3xl font-bold">PKR 5,300 <span className="text-lg text-gray-400">/month/</span></p>
                    <p className="text-sm text-gray-400 mt-1">Cancel anytime</p>
                </div>

                {/* BUTTONS */}
                <div className="flex flex-col gap-3">
                    <a href={checkoutUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-center hover:bg-blue-700">Upgrade to Pro →</a>
                    <button onClick={onClose} className="w-full text-gray-500 py-2 text-sm hover:text-gray-700">Maybe later</button>
                </div>
            </div>
        </div>
    )
}