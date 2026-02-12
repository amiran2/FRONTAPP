'use client'
import { useEffect, useState } from 'react'
import '../style.css'
import { useRouter } from 'next/navigation'
import Desk from "@/app/components/dashcomp/home";
import Curse from "@/app/components/dashcomp/curses";
import Startai from "@/app/components/dashcomp/startAI";
import User from "@/app/components/dashcomp/user";
import {router} from "next/client";



interface FowData {
    title: string;
    date: number;
    description: string;
}

interface count1 {
    count: number;
}

interface User {
    id: number;
    email: string;
    name: string;
    createdAt: string;
}


export default function Home() {
    const router = useRouter()

    const token = localStorage.getItem('token');

    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<FowData | null>(null)
    const [open, setOpen] = useState(false)
    const [open1, setOpen1] = useState(false)

    const [active, setActive] = useState<'home' | 'curses' | 'chat' | 'user'>('home')

    const [register, setRegister] = useState<FowData | null>(null)
    const [count, setCount] = useState<number | null>(null)
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [registerRes, countRes] = await Promise.all([
                    fetch('http://localhost:5555/api/fow/content'),
                    fetch('http://localhost:5555/api/fow/countcont')
                ])

                if (!registerRes.ok || !countRes.ok)
                    throw new Error('Ошибка при запросе')

                const registerData = await registerRes.json()
                const countData = await countRes.json()

                setRegister(registerData)
                setCount(countData.count)
            } catch (err: any) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])
    useEffect(() => {
        const token = localStorage.getItem('token')

        if (!token) {
            router.push('/login')
            return
        }

        fetch('http://localhost:5555/api/fow/register', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(res => {
                if (res.status === 401) {
                    localStorage.removeItem('token')
                    router.push('/login')
                    return null
                }
                return res.json()
            })
            .then(data => {
                if (data) setUserData(data)
            })
            .finally(() => setLoading(false))
    }, [router])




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





    const ToCreate = () => {
        router.push('/create/curses/')
    }






    return (


        <div className="h-full w-full absolute bg-gray-50 text-gray-800 ">
            <div
                className={`
                 fixed top-0 right-0 h-full w-56 bg-white border border-gray-300
                 text-gray-900 z-40 transform transition-transform
                  duration-300 ease-in-out p-2 visible-mobile
                  ${open ? "translate-x-0" : "translate-x-full"}
                  `}
            >

                <div className="h-16 flex items-center justify-center border-b border-gray-300 font-semibold text-lg">
                    Menu
                </div>


                <div className="flex flex-col p-3 gap-1">
                    <button
                        className=" w-full h-12 px-3 flex items-center rounded-lg hover:bg-gray-100 transition text-left"
                        onClick={() => setActive('user')}
                    >
                        Profile
                    </button>

                    <button
                        className=" w-full h-12 px-3 flex items-center rounded-lg hover:bg-gray-100 transition text-left"
                    >
                        My Courses
                    </button>

                    <button
                        className=" w-full h-12 px-3 flex items-center rounded-lg hover:bg-gray-100 transition text-left"
                    >
                        Settings
                    </button>

                    <button
                        className=" w-full h-12 px-3 flex items-center rounded-lg hover:bg-gray-100 transition text-left"
                    >
                        Logout
                    </button>
                </div>

            </div>

            <div className="fixed h-screen w-screen flex justify-end items-end p-2 pointer-events-none z-100">



            </div>


            <div className="parentDash h-full w-full grid grid-rows-[auto_1fr] grid-cols-[250px_1fr]">


                <div className="div1-dash col-span-2 h-18 bg-white flex items-center  px-6 justify-between  border-b border-gray-300 z-60">
                    <div className="">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 210 40"
                            width="100"
                            height="20"
                            fill="currentColor"
                        >

                            <rect x="0" y="4" width="6" height="32"/>
                            <rect x="6" y="4" width="14" height="6"/>
                            <rect x="20" y="10" width="6" height="20"/>
                            <rect x="6" y="30" width="14" height="6"/>


                            <rect x="34" y="4" width="6" height="32"/>
                            <rect x="40" y="30" width="16" height="6"/>


                            <rect x="66" y="4" width="6" height="10"/>
                            <rect x="82" y="4" width="6" height="10"/>
                            <rect x="72" y="14" width="10" height="12"/>
                            <rect x="66" y="26" width="6" height="10"/>
                            <rect x="82" y="26" width="6" height="10"/>


                            <rect x="98" y="30" width="6" height="6"/>

                            <rect x="114" y="4" width="6" height="32"/>
                            <rect x="120" y="4" width="18" height="6"/>
                            <rect x="120" y="17" width="14" height="6"/>
                            <rect x="120" y="30" width="18" height="6"/>


                            <rect x="150" y="4" width="6" height="32"/>
                            <rect x="156" y="4" width="14" height="6"/>
                            <rect x="170" y="10" width="6" height="20"/>
                            <rect x="156" y="30" width="14" height="6"/>


                            <rect x="186" y="4" width="6" height="26"/>
                            <rect x="200" y="4" width="6" height="26"/>
                            <rect x="186" y="30" width="20" height="6"/>
                        </svg>



                    </div>



                    <div className="flex items-center gap-4 hidden-mobile h-full">

                        <div className="flex items-center">
                            <div className="flex items-center overflow-hidden">
                                <form className="form relative ">
                                    <button className="absolute left-2 -translate-y-1/2 top-1/2 p-1 ">
                                        <svg
                                            width="17"
                                            height="16"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            role="img"
                                            aria-labelledby="search"
                                            className="w-5 h-5 text-gray-700"
                                        >
                                            <path
                                                d="M7.667 12.667A5.333 5.333 0 107.667 2a5.333 5.333 0 000 10.667zM14.334 14l-2.9-2.9"
                                                stroke="currentColor"
                                                strokeWidth="1.333"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            ></path>
                                        </svg>
                                    </button>

                                    <input
                                        className=" border-2 border-gray-200 input rounded-full px-8 py-3  focus:outline-none focus:border-blue-500 placeholder-gray-400 transition-all duration-300 "
                                        placeholder="Search..."

                                        type="text"
                                    />
                                    <button type="reset" className="absolute right-3 -translate-y-1/2 top-1/2 p-1">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="w-5 h-5 text-gray-700"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M6 18L18 6M6 6l12 12"
                                            ></path>
                                        </svg>
                                    </button>

                                </form>


                            </div>
                        </div>

                        <svg
                            width="20"
                            height="20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            viewBox="0 0 24 24"
                        >
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.08a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.52-1H3a2 2 0 1 1 0-4h.08a1.65 1.65 0 0 0 1.52-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 8.92 4.6a1.65 1.65 0 0 0 1-1.52V3a2 2 0 1 1 4 0v.08a1.65 1.65 0 0 0 1 1.52 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.52 1H21a2 2 0 1 1 0 4h-.08a1.65 1.65 0 0 0-1.52 1z" />
                        </svg>



                        <button className="relative hover:text-blue-500 transition">
                            <svg width="30" height="30" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                <rect width="20" height="20" fill="none"/>


                                <rect x="6" y="4" width="8" height="8" fill="currentColor"/>
                                <rect x="5" y="6" width="1" height="6" fill="currentColor"/>
                                <rect x="14" y="6" width="1" height="6" fill="currentColor"/>


                                <rect x="4" y="12" width="12" height="2" fill="currentColor"/>


                                <rect x="9" y="14" width="2" height="2" fill="currentColor"/>
                            </svg>
                        </button>
                        <div className="w-11 h-11 rounded-full bg-gray-200 flex items-center justify-center text-center font-semibold text-gray-600 cursor-pointer"  onClick={() => setActive('user')}>
                            {user.name.charAt(0)}
                        </div>

                    </div>

                    <div className="h-full w-10 visible-mobile center-poz cursor-pointer"  onClick={() => setOpen(!open)}>
                        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                        <rect x="5" y="10" width="30" height="4" rx="2" fill="#000"/>
                        <rect x="5" y="18" width="30" height="4" rx="2" fill="#000"/>
                        <rect x="5" y="26" width="30" height="4" rx="2" fill="#000"/>
                    </svg>
                    </div>
                </div>


                <div className="div2-dash bg-gray-200 p-3 flex flex-col pt-10  hidden-tablet gap-2  border border-gray-300" >
                    <div
                        onClick={() => setActive('home')}
                        className="w-[90%] h-12 p-2 gap-3 flex items-center justify-start rounded-md hover:bg-gray-100 transition-all cursor-pointer">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M3 10L12 3l9 7v10a2 2 0 0 1-2 2h-4a1 1 0 0 1-1-1v-4H10v4a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V10z" />
                        </svg>
                        <h1>Main page</h1>

                    </div>






                    <div
                        onClick={() => setActive('curses')}
                        className="w-[90%] h-12 p-2 gap-3 flex items-center justify-start rounded-md hover:bg-gray-100 transition-all cursor-pointer">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" />
                            <path d="M4 19a2 2 0 0 0 2 2h14" />
                            <path d="M4 5v14" />
                            <path d="M8 7h8" />
                            <path d="M8 11h8" />
                        </svg>

                        <h1>courses</h1>
                    </div>



                    <div
                        onClick={() => setActive('chat')}
                        className="w-[90%] h-12 p-2 gap-3 flex items-center justify-start rounded-md hover:bg-gray-100 transition-all cursor-pointer">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        <h1>Chat</h1>
                    </div>

                    <div
                        onClick={ToCreate}
                        className="w-[90%] h-12 p-2 gap-3 flex items-center justify-start rounded-md hover:bg-gray-100 transition-all cursor-pointer">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M12 5v14" />
                            <path d="M5 12h14" />
                        </svg>
                        <h1>Create</h1>
                    </div>



                </div>


                <div className="div2-dash  border border-gray-300 bg-gray-200 flex flex-row justify-around items-center visible-tablet border-b-1 border-gray-300">
                    <div
                        onClick={() => setActive('home')}
                        className="center-poz hover:bg-gray-100 flex-1 h-full transition-all font-medium">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M3 10L12 3l9 7v10a2 2 0 0 1-2 2h-4a1 1 0 0 1-1-1v-4H10v4a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V10z" />
                        </svg>

                    </div>


                    <div
                        onClick={() => setActive('curses')}
                        className="center-poz hover:bg-gray-100 flex-1 h-full transition-all font-medium">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" />
                            <path d="M4 19a2 2 0 0 0 2 2h14" />
                            <path d="M4 5v14" />
                            <path d="M8 7h8" />
                            <path d="M8 11h8" />
                        </svg>

                    </div>

                    <div
                        onClick={() => setActive('chat')}
                        className="center-poz hover:bg-gray-100 flex-1 h-full transition-all font-medium">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>

                    </div>

                </div>



                {active === 'home' && (
                    <div className="div3-dash  border border-gray-300">
                        <Desk ></Desk>
                    </div>
                )}


                {active === 'curses' && (
                    <div className="div3-dash  border border-gray-300">
                        <Curse></Curse>
                    </div>
                )}

                {active === 'chat' && (
                    <div className="div3-dash  border border-gray-300">
                        <Startai></Startai>
                    </div>
                )}

                {active === 'user' && (
                    <div className="div3-dash  border border-gray-300">
                        <User></User>
                    </div>
                )}






            </div>
        </div>
    );
}

