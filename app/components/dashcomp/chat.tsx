'use client'

import { useState, useRef, useEffect } from 'react'

export default function Chat() {
    const [messages, setMessages] = useState([
        { role: 'ai', content: 'Привет 👋 Чем могу помочь?' }
    ])
    const [input, setInput] = useState('')
    const endRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const sendMessage = () => {
        if (!input.trim()) return

        setMessages(prev => [
            ...prev,
            { role: 'user', content: input },
            { role: 'ai', content: 'ИИ пока не внедрен' }
        ])

        setInput('')
    }

    return (
        <div className="flex h-full w-full flex-col bg-gradient-to-b from-gray-50 to-gray-100">


            <div className="flex-1 overflow-y-auto px-8 py-10 space-y-6">
                {messages.map((m, i) => (
                    <div
                        key={i}
                        className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[65%] px-5 py-3 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                                m.role === 'user'
                                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-br-md'
                                    : 'bg-white text-gray-800 rounded-bl-md'
                            }`}
                        >
                            {m.content}
                        </div>
                    </div>
                ))}
                <div ref={endRef} />
            </div>


            <div className="px-8 py-6 border border-gray-300 bg-white/70 backdrop-blur">
                <div className="flex items-center gap-4 bg-white rounded-xl px-4 py-3 shadow-sm">
                    <input
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && sendMessage()}
                        placeholder="Напиши сообщение…"
                        className="flex-1 text-[15px] text-gray-800 outline-none placeholder-gray-400"
                    />
                    <button
                        onClick={sendMessage}
                        className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
                    >
                        Send
                    </button>
                </div>
            </div>

        </div>

    )
}
