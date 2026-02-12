'use client'


import {useRouter} from "next/navigation";

export default function Startai() {
    const router = useRouter()

    const ToChat = () => {
        router.push('/AI')
    }

    return (
        <div className="h-screen w-full overflow-y-auto pb-25">

            <div className="purple-gradient-bg min-h-screen flex flex-col justify-center items-center text-white p-6 relative overflow-hidden">

                <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

                <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">


                    <div className="inline-block p-6 bg-white/20 backdrop-blur-sm rounded-3xl mb-4">
                        <svg
                            width="96"
                            height="96"
                            viewBox="0 0 120 120"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <defs>
                                <linearGradient id="binomGradient" x1="0" y1="0" x2="120" y2="120">
                                    <stop offset="0%" stopColor="#6366F1"/>
                                    <stop offset="100%" stopColor="#06B6D4"/>
                                </linearGradient>
                            </defs>


                            <rect width="120" height="120" rx="32" fill="#0F172A"/>

                            <circle cx="60" cy="60" r="30" stroke="url(#binomGradient)" strokeWidth="4"/>


                            <circle cx="60" cy="28" r="5" fill="url(#binomGradient)"/>
                            <circle cx="92" cy="60" r="5" fill="url(#binomGradient)"/>
                            <circle cx="60" cy="92" r="5" fill="url(#binomGradient)"/>
                            <circle cx="28" cy="60" r="5" fill="url(#binomGradient)"/>


                            <line x1="60" y1="33" x2="60" y2="87" stroke="url(#binomGradient)" strokeWidth="2"/>
                            <line x1="33" y1="60" x2="87" y2="60" stroke="url(#binomGradient)" strokeWidth="2"/>


                            <circle cx="60" cy="60" r="8" fill="url(#binomGradient)"/>
                        </svg>

                    </div>


                    <h1 className="text-6xl font-bold leading-tight animate-fade-in">
                        Welcome to JEI AI
                    </h1>

                    <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed animate-fade-in-delay">
                        Experience the future of productivity with intelligent automation.
                        Let our AI agent handle your tasks while you focus on what matters most.
                    </p>


                    <div className="flex gap-4 justify-center items-center flex-wrap pt-4 animate-fade-in-delay-2">
                        <button className="bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl" onClick={ToChat}>
                            Get Started Free
                        </button>
                        <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/30 transition-all duration-300 border-2 border-white/30">
                            Watch Demo
                        </button>
                    </div>


                    <div className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto animate-fade-in-delay-3">
                        <div className="space-y-2">
                            <div className="text-4xl font-bold">10K+</div>
                            <div className="text-white/80">Active Users</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl font-bold">99.9%</div>
                            <div className="text-white/80">Uptime</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl font-bold">24/7</div>
                            <div className="text-white/80">AI Support</div>
                        </div>
                    </div>
                </div>


                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>


            <div className="bg-gray-50 py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
                        Powerful Features
                    </h2>
                    <p className="text-center text-gray-600 h-20 text-lg">
                        Everything you need to automate and optimize your workflow
                    </p>

                    <div className="grid md:grid-cols-3 gap-8">

                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 feature-card">
                            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-900">Lightning Fast</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Process tasks in milliseconds with our optimized AI engine
                            </p>
                        </div>


                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 feature-card">
                            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-900">Secure & Private</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Your data is encrypted and never shared with third parties
                            </p>
                        </div>


                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 feature-card">
                            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-900">Smart Learning</h3>
                            <p className="text-gray-600 leading-relaxed">
                                AI adapts to your preferences and improves over time
                            </p>
                        </div>
                    </div>
                </div>
            </div>


            <div className="bg-gradient-to-br from-purple-600 to-purple-800 py-20 px-6">
                <div className="max-w-4xl mx-auto text-center text-white">
                    <h2 className="text-4xl font-bold mb-6">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-white/90 mb-10">
                        Join thousands of users who are already boosting their productivity
                    </p>
                    <button className="bg-white text-purple-600 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl">
                        Start Free Trial
                    </button>
                </div>
            </div>
        </div>

    )
}
