import { notFound } from "next/navigation";

async function fetchUser(id) {
    const reponse = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if(!reponse.ok) return null;
    
    const user = await reponse.json();
    return user;
}

export default async function Users({ params }) {
    const { userId } = params;
    const user = await fetchUser(userId);

    if (!user) {
        notFound();
    }

    return (
        <div>
            <h1><strong>User Name:</strong> {user.name}</h1>
            <h1><strong>Username:</strong> {user.username}</h1>
            <h1><strong>Email:</strong> {user.email}</h1>
            <h1><strong>Website:</strong> {user.website}</h1>
            <h1><strong>Phone:</strong> {user.phone}</h1>
        </div>
    )
}