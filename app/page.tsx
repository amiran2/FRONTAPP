"use client";

import {useEffect, useState} from "react";
import { useRouter } from "next/navigation";




export default function LoginPage() {
    const [formData, setFormData] = useState({ ID: "", pass: "" });
    const [message, setMessage] = useState("");
    const router = useRouter();







    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const payload = {
            ID: Number(formData.ID),
            pass: Number(formData.pass),
        };

        try {
            const res = await fetch("http://localhost:5555/api/fow/login", {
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
                    type="number"
                    name="ID"
                    placeholder="ID"
                    value={formData.ID}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type="number"
                    name="pass"
                    placeholder="Password"
                    value={formData.pass}
                    onChange={handleChange}
                    required
                />
                <br />
                <button type="submit">Login</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}
