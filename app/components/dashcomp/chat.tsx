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
            { role: 'ai', content: 'Это заглушка ответа ИИ 🤖' }
        ])

        setInput('')
    }

    return (
        <div className="flex h-full w-full justify-center bg-gray-300 text-white overflow-x-auto">
            <div className="flex w-full max-w-2xl flex-col">
                <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
                    {messages.map((m, i) => (
                        <div
                            key={i}
                            className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                                m.role === 'user'
                                    ? 'ml-auto bg-white text-black'
                                    : 'mr-auto bg-neutral-800 text-white'
                            }`}
                        >
                            {m.content}
                        </div>
                    ))}
                    <div ref={endRef} />
                </div>

                <div className=" p-4">
                    <div className="flex items-center gap-2 rounded-xl bg-neutral-500 p-2">
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && sendMessage()}
                            placeholder="Напиши сообщение..."
                            className="flex-1 bg-transparent px-2 text-sm outline-none"
                        />
                        <button
                            onClick={sendMessage}
                            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:opacity-80"
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
