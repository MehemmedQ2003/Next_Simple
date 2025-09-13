export default function NotFoundPage() {
    return (
        <div style={{ textAlign: "center", padding: "50px" }}>
            <h1 style={{ fontSize: "3rem", color: "#ff6347" }}>
                404 - Page Not Found
            </h1>
            <p style={{ fontSize: "1.2rem" }}>
                Ooops! The page you are looking for does not exist.
            </p>
            <a href="/" style={{ color: "#842727ff", textDecoration: "underline" }}>
                Go back to Home
            </a>
        </div>
    )
}