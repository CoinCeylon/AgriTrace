import { Link } from "react-router-dom";
import { Sprout } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { dashboardPath } from "../utils/helpers";

export default function Navbar() {

    const { user } = useAuth();

    return (

        <header className="navbar">

            <Link to="/" className="brand">
                <Sprout size={30} />
                AgriTrace
            </Link>

            <nav className="nav-links">

                <Link to="/verify">
                    Verify Product
                </Link>

                {user ? (

                    <Link
                        className="btn btn-primary"
                        to={dashboardPath(user.role)}
                    >
                        Dashboard
                    </Link>

                ) : (

                    <>
                        <Link to="/login">
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="btn btn-primary"
                        >
                            Get Started
                        </Link>
                    </>
                )}

            </nav>

        </header>
    );
}
