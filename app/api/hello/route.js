import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json({ message: "Hello World" });
};

export async function POST(req) {
    const data = await req.json();
    const { name } = data;
    return NextResponse.json({ message: `Hello ${name}` });
};