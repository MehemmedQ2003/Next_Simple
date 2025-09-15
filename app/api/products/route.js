import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json({
        products: [
            {
                id: 1,
                title: "Product 1",
                description: "Product 1 description",
                price: 100
            }
        ]
    })
};

export async function POST(request) {
    const data =await request.json();
    return NextResponse.json({
        data
    });
}