export async function GET(request, { params }) {
    const id = (await params).id;
    return new Response(
        JSON.stringify({ id, name: `User ${id}` }),
        {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        }
    );
}

export async function DELETE(request, { params }) {
    const id = (await params).id;
    return new Response(null, { status: 204 });
}
