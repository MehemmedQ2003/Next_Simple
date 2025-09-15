import { NextResponse } from "next/server";
import data from "@/public/data.json"

export async function GET(request, context) {
    const { params } = context;
    const user = data.filter(x => params.userId == x.id.toString());

    return NextResponse.json({ user });
}