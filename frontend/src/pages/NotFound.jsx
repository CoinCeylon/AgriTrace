import { Link } from "react-router-dom";

export default function NotFound() {

    return (

        <main className="auth-page">

            <div className="auth-card">

                <h1>404</h1>

                <h2>Page Not Found</h2>

                <p>
                    The requested page could not be found.
                </p>

                <Link
                    className="btn btn-primary"
                    to="/"
                >
                    Back to Home
                </Link>

            </div>

        </main>
    );
}
