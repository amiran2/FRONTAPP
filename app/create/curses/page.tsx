"use client";

import {useEffect, useState} from "react";
import { useRouter } from "next/navigation";




export default function LoginPage() {
    const [formData, setFormData] = useState({ title: "", date: "", description: "" });
    const [message, setMessage] = useState("");
    const router = useRouter();







    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const payload = {
            title: String(formData.title),
            date: Number(formData.date),
            description: String(formData.description),
        };

        try {
            const res = await fetch("http://localhost:5555/api/fow/contentcreate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (res.ok && data.success) {
                router.push("/dashboard");
            } else {
                setMessage("Invalid ID or password");
            }
        } catch (error) {
            console.error(error);
            setMessage("Error connecting to server");
        }
    };





    return (
        <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type=""
                    name="title"
                    placeholder="ttile"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type="number"
                    name="date"
                    placeholder="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type=""
                    name="description"
                    placeholder="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Submit</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}
