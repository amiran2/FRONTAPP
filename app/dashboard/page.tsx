'use client'
import { useEffect, useState } from 'react'
import '../style.css'
import {useRouter} from "next/router";
import Desk from "@/app/components/dashcomp/home";
import Curse from "@/app/components/dashcomp/curses";
import Chat from "@/app/components/dashcomp/chat";


interface FowData {
    title: string;
    date: number;
    description: string;

}

export default function Home() {

    const [open, setOpen] = useState(false)
    const [open1, setOpen1] = useState(false)

    const [active, setActive] = useState<'home' | 'curses' | 'chat'>('home')

    const [data, setData] = useState<FowData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('http://localhost:5555/api/fow/register');
                if (!res.ok) throw new Error('Ошибка при запросе');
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


        <div className="h-full w-full absolute bg-gray-50 text-gray-800">
            <div
                className={`
                fixed top-0 right-0 h-full w-40 bg-gray-300 text-white z-40
                transform transition-transform duration-300 ease-in-out visible-mobile
                ${open ? 'translate-x-0' : 'translate-x-full'}
                `}
            >
            </div>

            <div className="parentDash h-full w-full grid grid-rows-[auto_1fr] grid-cols-[250px_1fr]">


                <div className="div1-dash col-span-2 h-20 bg-white flex items-center  px-6 justify-between  border-b border-gray-300 z-60">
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

                    <div className="flex items-center gap-4 hidden-mobile">
                        <input
                            type="text"
                            placeholder="ПОИСК..."
                            className="
                            bg-gray-100
                            border-2 border-gray-800
                            font-mono text-xs tracking-widest
                            px-3 py-2
                            shadow-[4px_4px_0_#000]
                            outline-none

                            w-24
                            focus:w-64

                            transition-all duration-300 ease-out
                            placeholder:text-gray-500
                            "
                        />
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
                        <div className="w-9 h-9 bg-gray-300 rounded-full border-2 border-white shadow-md"></div>
                    </div>

                    <div className="h-full w-10 visible-mobile center-poz cursor-pointer"  onClick={() => setOpen(!open)}>
                        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                        <rect x="5" y="10" width="30" height="4" rx="2" fill="#000"/>
                        <rect x="5" y="18" width="30" height="4" rx="2" fill="#000"/>
                        <rect x="5" y="26" width="30" height="4" rx="2" fill="#000"/>
                    </svg>
                    </div>
                </div>


                <div className="div2-dash bg-gray-200 p-3 flex flex-col pt-10  hidden-tablet gap-2" >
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
                            <path d="M22 12v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7" />
                            <path d="M16 6l-4-4-4 4" />
                            <path d="M12 2v14" />
                        </svg>
                        <h1>applications</h1>
                    </div>



                    <div
                        onClick={() => setActive('chat')}
                        className="w-[90%] h-12 p-2 gap-3 flex items-center justify-start rounded-md hover:bg-gray-100 transition-all cursor-pointer">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        <h1>Chat</h1>
                    </div>



                </div>


                <div className="div2-dash bg-gray-200 flex flex-row justify-around items-center visible-tablet border-b-1 border-gray-300">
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
                            <path d="M22 12v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7" />
                            <path d="M16 6l-4-4-4 4" />
                            <path d="M12 2v14" />
                        </svg>

                    </div>

                    <div
                        onClick={() => setActive('curses')}
                        className="center-poz hover:bg-gray-100 flex-1 h-full transition-all font-medium">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>

                    </div>

                </div>



                {active === 'home' && (
                    <div className="div3-dash">
                        <Desk ></Desk>
                    </div>
                )}


                {active === 'curses' && (
                    <div className="div3-dash">
                        <Curse></Curse>
                    </div>
                )}

                {active === 'chat' && (
                    <div className="div3-dash">
                        <Chat></Chat>
                    </div>
                )}





            </div>
        </div>
    );
}

