'use client';
import '../../style.css';
import { useEffect, useState } from "react";

interface FowData {
    id: React.Key | undefined;
    title: string;
    date: number;
    descripton: string;
    createdAt: string;
}

export default function Curse() {

    const [data, setData] = useState<FowData[]>([]); // массив
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('http://localhost:5555/api/fow/curses');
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



    return (
        <div className="h-full w-full bg-gray-100 overflow-y-auto p-6 ">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                {data.map((item) => (
                    <div
                        key={item.id}
                        className="
                        bg-white rounded-xl shadow-md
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
        </div>

    );
}
