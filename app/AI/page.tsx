'use client'

import { useState, useRef, useEffect } from 'react'

export default function Chat() {
    const [messages, setMessages] = useState([
        { role: 'ai', content: 'Привет, Чем могу помочь?' }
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
        <div className="flex h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">

            <div className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
                <div className="p-4 border-b border-gray-200">
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        <span className="font-medium">Назад</span>
                    </button>
                </div>

                <div className="flex-1 p-4">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">История</h3>
                    <div className="space-y-2">
                        <div className="p-3 rounded-lg bg-blue-50 border border-blue-100 cursor-pointer hover:bg-blue-100 transition">
                            <p className="text-sm font-medium text-gray-800">Текущий чат</p>
                            <p className="text-xs text-gray-500 mt-1">Сейчас</p>
                        </div>
                    </div>
                </div>
            </div>


            <div className="flex-1 flex flex-col">

                <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
                    <h1 className="text-xl font-semibold text-gray-800">Чат-ассистент</h1>
                    <p className="text-sm text-gray-500 mt-1">Онлайн</p>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-8 space-y-4">
                    {messages.map((m, i) => (
                        <div
                            key={i}
                            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[70%] px-4 py-3 rounded-2xl text-[15px] leading-relaxed shadow-md ${
                                    m.role === 'user'
                                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm'
                                        : 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm'
                                }`}
                            >
                                {m.content}
                            </div>
                        </div>
                    ))}
                    <div ref={endRef} />
                </div>

                <div className="px-6 py-4 bg-white border-t border-gray-200">
                    <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-200 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition">
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && sendMessage()}
                            placeholder="Напишите сообщение..."
                            className="flex-1 text-[15px] text-gray-800 bg-transparent outline-none placeholder-gray-400"
                        />
                        <button
                            onClick={sendMessage}
                            className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium hover:from-blue-700 hover:to-indigo-700 shadow-sm transition-all active:scale-95"
                        >
                            Отправить
                        </button>
                    </div>
                </div>
            </div>

            <div className="w-72 bg-white border-l border-gray-200 p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Информация</h3>

                <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-semibold">
                                AI
                            </div>
                            <div>
                                <p className="font-medium text-gray-800">Ассистент</p>
                                <p className="text-xs text-gray-500">Всегда готов помочь</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Возможности</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 mt-0.5">•</span>
                                <span>Ответы на вопросы</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 mt-0.5">•</span>
                                <span>Помощь с задачами</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 mt-0.5">•</span>
                                <span>Генерация идей</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    )
}
