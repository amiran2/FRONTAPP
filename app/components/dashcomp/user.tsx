'use client';
import '../../style.css';
import { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import {router} from "next/client";

interface FowData {
    id: React.Key | undefined;
    title: string;
    date: number;
    descripton: string;
    createdAt: string;
}


interface User {
    id: number;
    email: string;
    name: string;
    createdAt: string;
}

export default function User() {
    const token = localStorage.getItem('token');

    const [user, setUser] = useState<User | null>(null);
    const [data, setData] = useState<FowData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchProfile();
    }, []);
    const fetchProfile = async () => {
        const token = localStorage.getItem('token');


        if (!token) {
            router.push('/login');
            return;
        }

        try {
            const response = await fetch('http://localhost:5555/api/auth/profile', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch profile');
            }


            const data = await response.json();
            setUser(data);
        } catch (error) {
            console.error('Error:', error);

            localStorage.removeItem('token');
            router.push('/login');
        } finally {
            setLoading(false);
        }
    };


    if (loading) {
        return <div className="p-10">Loading...</div>;
    }

    if (!user) {
        return null;
    }




    return (
        <div className="h-screen w-full bg-gray-100 overflow-y-auto">
            <div className="w-full mx-auto py-10 px-4 flex flex-col gap-6">

                <div className="bg-white rounded-2xl border border-gray-300 p-6 flex flex-col sm:flex-row items-center gap-6 ">
                    <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-semibold text-gray-600">
                        {user.name.charAt(0)}
                    </div>

                    <div className="flex-1 flex flex-col gap-1 text-center sm:text-left ">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            {user.name}
                        </h2>
                        <p className="text-gray-500 text-sm">
                            {user.email}
                        </p>

                        <div className="mt-3 flex gap-3 justify-center sm:justify-start">
                            <button className="px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition">
                                Edit profile
                            </button>
                            <button className="px-5 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition">
                                Settings
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">

                    <div className="bg-white rounded-xl p-4  flex justify-between items-center border border-gray-300">
                        <span className="text-gray-500 text-sm">Username</span>
                        <span className="font-medium text-gray-800"> {user.name}</span>
                    </div>

                    <div className="bg-white rounded-xl p-4  flex justify-between items-center border border-gray-300">
                        <span className="text-gray-500 text-sm">Role</span>
                        <span className="font-medium text-gray-800">User</span>
                    </div>

                    <div className="bg-white rounded-xl p-4  flex justify-between items-center border border-gray-300">
                        <span className="text-gray-500 text-sm">Joined</span>
                        <span className="font-medium text-gray-800"> {new Date(user.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="bg-white rounded-xl p-4  flex justify-between items-center border border-gray-300">
                        <span className="text-gray-500 text-sm">Status</span>
                        <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                            Active
                        </span>
                    </div>

                </div>


            </div>
            <div className="w-full h-full flex flex-col gap-8  p-6  rounded-xl">
                <h2 className="text-2xl font-bold text-gray-900">Отчёт о выполненной работе</h2>

                <div className="flex flex-col lg:flex-row gap-6">

                    <div className="w-full lg:w-1/2 bg-white rounded-xl border border-gray-300 p-4 overflow-x-auto ">
                        <h3 className="text-lg font-semibold mb-4">Выполненные задачи</h3>
                        <table className="w-full text-left border-collapse">
                            <thead>
                            <tr className="bg-gray-100">
                                <th className="py-2 px-3 border-b text-gray-600">Задача</th>
                                <th className="py-2 px-3 border-b text-gray-600">Статус</th>
                                <th className="py-2 px-3 border-b text-gray-600">Срок</th>
                                <th className="py-2 px-3 border-b text-gray-600">Прогресс</th>
                            </tr>
                            </thead>
                            <tbody>
                            {[
                                { task: 'Создание интерфейса', status: 'Выполнено', date: '05.02.2026', progress: 100 },
                                { task: 'Тестирование функционала', status: 'В процессе', date: '08.02.2026', progress: 50 },
                                { task: 'Деплой и настройка', status: 'Не начато', date: '10.02.2026', progress: 0 },
                            ].map((item, i) => (
                                <tr key={i} className="hover:bg-gray-50 transition">
                                    <td className="py-2 px-3 border-b">{item.task}</td>
                                    <td className={`py-2 px-3 border-b font-medium ${
                                        item.status === 'Выполнено'
                                            ? 'text-green-600'
                                            : item.status === 'В процессе'
                                                ? 'text-yellow-600'
                                                : 'text-red-600'
                                    }`}>
                                        {item.status}
                                    </td>
                                    <td className="py-2 px-3 border-b">{item.date}</td>
                                    <td className="py-2 px-3 border-b">
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full transition-all duration-700"
                                                style={{ width: `${item.progress}%` }}
                                            ></div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>


                    <div className="w-full lg:w-1/2 bg-white rounded-xl border border-gray-300 p-4">
                        <h3 className="text-lg font-semibold mb-4">График прогресса</h3>
                        {[
                            { day: '01.02', progress: 20 },
                            { day: '02.02', progress: 40 },
                            { day: '03.02', progress: 60 },
                            { day: '04.02', progress: 80 },
                            { day: '05.02', progress: 100 },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2 mb-2">
                                <span className="text-xs w-10">{item.day}</span>
                                <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                                    <div
                                        className="bg-blue-600 h-2 rounded-full transition-all duration-700"
                                        style={{ width: `${item.progress}%` }}
                                    ></div>
                                </div>
                                <span className="text-xs w-8 text-right">{item.progress}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>


        </div>




    );
}
