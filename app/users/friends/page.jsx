"use client";

import { useState } from "react";

async function MakeRequest() {
    const res = await fetch(`/api/hello`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: "Muhammad" }),
    });

    const data = await res.json();
    return { data };
}

export default function Friends() {
    const [message, setMessage] = useState(""); 
    const onClick = async () => {
        const { data } = await MakeRequest();
        setMessage(data.message);
    }
    return (
        <div>
            <h1>{message}</h1>
            <button onClick={onClick}>Click</button>
        </div>
    )
}