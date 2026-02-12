'use client'
import '../../style.css'
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from 'framer-motion';

interface FowData {
    id: number
    title: string
    date: number
    descripton: string
    createdAt: string
}

interface Physics {
    id: number
    title: string
    date: number
    descripton: string
    createdAt: string
}

export default function Curse() {
    const [data, setData] = useState<FowData[]>([])
    const [physics, setPhysics] = useState<Physics[]>([])
    const [countM, setCountM] = useState<number | null>(null)
    const [countMath, setCountMath] = useState<number | null>(null)
    const [countPhysics, setCountPhysic] = useState<number | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [showAll, setShowAll] = useState(false);
    const [cards, setCards] = useState([]);

    const visibleCards = showAll ? data : data.slice(0, 3);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [registerRes, countRes, countMath, physics, countPhysics] = await Promise.all([
                    fetch('http://localhost:5555/api/fow/content'),
                    fetch('http://localhost:5555/api/fow/countcont'),
                    fetch('http://localhost:5555/api/fow/countmath'),
                    fetch('http://localhost:5555/api/fow/physics'),
                    fetch('http://localhost:5555/api/fow/countphysics'),

                ])

                if (!registerRes.ok || !countRes.ok)
                    throw new Error('Ошибка при запросе')

                const registerData = await registerRes.json()
                const countData = await countRes.json()
                const physicsM = await physics.json()
                const countP = await countPhysics.json()

                setData(registerData)
                setPhysics(physicsM)
                setCountM(countData.count)
                setCountPhysic(countP.count)
            } catch (err: any) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])


    if (error) return <div>Error: {error}</div>

    return (
        <div className="h-screen w-full bg-gray-100 overflow-y-auto p-6 mb-25">

            <section className="mb-20 mt-20s">
                <div className="w-full h-20 flex items-center p-5">
                    <div className="text-2xl font-semibold">
                        Physics

                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full  ">
                    {physics.map((item) => (
                        <div
                            key={item.id}
                            className="
                        bg-white rounded-xl
                        hover:shadow-xl transition-shadow duration-300
                        p-5 flex flex-col gap-3 min-h-50 max-h-200 border border-gray-300
                        "
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">
                                    {item.title}
                                </h3>

                                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                        Day {item.date}
                    </span>
                            </div>

                            <p className="text-gray-700 text-sm break-words whitespace-normal leading-relaxed">
                                {item.descripton}
                            </p>

                            <div className="mt-auto pt-3 border-t border-gray-200 flex justify-between items-center">
                    <span className="text-xs text-gray-500">
                        {new Date(item.createdAt).toLocaleDateString()}
                    </span>

                                <button className="text-sm text-blue-600 hover:text-blue-800 transition">
                                    Подробнее →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="h-full w-full">
                <div className="w-full h-30  flex flex-row items-center justify-start p-5">
                    <div className="text-center text-2xl font-semibold flex flex gap-4">
                        Math
                        <p>{countPhysics}</p>
                    </div>
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full ">
                    {data.map((item) => (
                        <div
                            key={item.id}
                            className="
                            bg-white rounded-xl border border-gray-300
                            hover:shadow-xl transition-shadow duration-300
                            p-5 flex flex-col gap-3 min-h-50 max-h-200
                            "
                            >
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">
                                    {item.title}
                                </h3>

                                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                                    Day {item.date}
                                </span>
                            </div>

                            <p className="text-gray-700 text-sm break-words whitespace-normal leading-relaxed">
                                {item.descripton}
                            </p>

                            <div className="mt-auto pt-3 border-t border-gray-200 flex justify-between items-center">
                                <span className="text-xs text-gray-500">
                                    {new Date(item.createdAt).toLocaleDateString()}
                                </span>

                                <button className="text-sm text-blue-600 hover:text-blue-800 transition">
                                    Подробнее →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <footer className="h-full w-full"></footer>
        </div>
    )
}
