'use client';
import '../../style.css';
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from 'framer-motion';

interface FowData {
    id: React.Key | undefined;
    title: string;
    date: number;
    descripton: string;
    createdAt: string;
}

export default function Desk() {


    const [data, setData] = useState<FowData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showAll, setShowAll] = useState(false);

    const visibleCards = showAll ? data : data.slice(0, 3);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('http://localhost:5555/api/fow/content');
                if (!res.ok) throw new Error('error response');
                const json = await res.json();
                setData(json);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const [courses] = useState([
        {
            title: "Frontend Development",
            description: "Learn HTML, CSS, Tailwind and modern React to build real projects.",
            bg: "bg-blue-200",
            deco: "bg-blue-300",
            time: "2h 30m",
        },
        {
            title: "Backend with Node.js",
            description: "Build APIs using NestJS, Prisma and PostgreSQL.",
            bg: "bg-green-200",
            deco: "bg-green-300",
            time: "3h 10m",
        },
        {
            title: "UI / UX Design",
            description: "Design clean interfaces and improve user experience.",
            bg: "bg-purple-200",
            deco: "bg-purple-300",
            time: "1h 45m",
        },
        {
            title: "Game Development",
            description: "Create games using Unity and C# from scratch.",
            bg: "bg-orange-200",
            deco: "bg-orange-300",
            time: "4h 00m",
        },
    ]);


    return (
        <div className="h-screen w-full bg-gray-100 overflow-y-auto p-6 mb-25">
            <section className=" w-full mb-20">
                <div className="h-full w-full">
                    <div className="h-full w-full">
                        <div className="w-full h-20 flex items-center p-5">
                            <div className="text-2xl font-semibold ">
                                Home
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full px-5 ">
                            {courses.map((course, index) => (
                                <div
                                    key={index}

                                    className={`
                                      home-el${index + 1}
                                    relative overflow-hidden
                                    ${course.bg}
                                    rounded-xl shadow-md
                                    hover:shadow-xl transition-shadow duration-300
                                    p-5 flex flex-col gap-3 min-h-[180px] 
                                    `}
                                >

                                    <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full ${course.deco} opacity-70`} />
                                    <div className={`absolute right-4 top-1/2 w-16 h-16 rounded-2xl ${course.deco} opacity-60`} />
                                    <div className={`absolute -right-10 bottom-4 w-28 h-28 rounded-full ${course.deco} opacity-50`} />

                                    <h3 className="relative z-10 font-semibold text-lg text-gray-900">
                                        {course.title}
                                    </h3>

                                    <p className="relative z-10 text-gray-700 text-sm leading-relaxed w-1/2">
                                        {course.description}
                                    </p>

                                    <div className="relative z-10 mt-auto pt-3 border-t border-black/10 flex justify-between items-center">
                                        <span className="text-xs text-gray-600">
                                            {course.time}
                                        </span>

                                        <button className="text-sm bg-sky-500 px-4 py-2 rounded-xl text-white hover:bg-sky-800 transition">
                                            Learn More →
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
            <section className="mb-20 mt-20s">
                <div className="w-full h-20 flex items-center p-5">
                    <div className="text-2xl font-semibold">
                        Continue
                    </div>
                </div>
                <div className="w-full">
                    <div className="grid grid-cols-1 gap-1 w-full">
                        <AnimatePresence>
                            {visibleCards.map((item) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -16 }}
                                    transition={{ duration: 0.25, ease: 'easeOut' }}
                                    className=" bg-white border border-gray-300 rounded-xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between w-full mx-auto transition-shadow hover:bg-gray-200"
                                >

                                    <div className="flex flex-col gap-1.5 max-w-full sm:max-w-[75%]">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <h3 className="font-semibold text-gray-900 text-base line-clamp-1">
                                                {item.title}
                                            </h3>

                                            <span className=" text-[10px] font-medium uppercase bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                                                Day {item.date}
                                            </span>
                                        </div>

                                        <p className="text-gray-500 text-sm line-clamp-2">
                                            {item.descripton}
                                        </p>

                                        <span className="text-[11px] text-gray-400">
                                            {new Date(item.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>


                                    <div className="flex items-center">
                                        <button
                                            className=" flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-blue-300 text-gray-700 transition-colors hover:bg-blue-600 hover:text-white"
                                        >

                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.4"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M9 6l6 6-6 6" />
                                            </svg>

                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>


                    {data.length > 4 && (
                        <div className="flex justify-center mt-8">
                            <button
                                onClick={() => setShowAll(!showAll)}
                                className=" group flex items-center gap-2 text-sm font-medium text-gray-600 transition-all duration-300 hover:text-gray-900"
                            >
                                <span>
                                    {showAll ? 'Скрыть' : 'Показать все'}
                                </span>

                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    className={` transition-transform duration-300 ${showAll ? 'rotate-180' : ''} group-hover:translate-y-0.5`}
                                >
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </button>
                        </div>
                    )}

                </div>


            </section>

            <section className="h-full w-full">
                <div className="w-full h-30  flex flex-row items-center justify-start p-5">
                    <div className="text-center text-2xl font-semibold">
                        Recommended courses
                    </div>
                </div>


            </section>
            <footer className="h-18 w-full"></footer>
        </div>

    );
}
