import { cookies, headers } from 'next/headers';

export async function GET(request) {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get('token');
    const token = tokenCookie ? tokenCookie.value : null;

    const headersList = await headers();
    const referer = headersList.get('referer') || null;

    const userAgent = request.headers.get('user-agent') || null;

    return new Response(
        JSON.stringify({ token, referer, userAgent }),
        { headers: { 'Content-Type': 'application/json' } }
    );
}
