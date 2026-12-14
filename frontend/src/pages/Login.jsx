import { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import {
    Sprout,
    Eye,
    EyeOff
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import {
    dashboardPath,
    getErrorMessage
} from "../utils/helpers";

export default function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] =
        useState(false);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] = useState("");

    const handleChange = (event) => {

        setForm(previous => ({
            ...previous,
            [event.target.name]: event.target.value
        }));
    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        setLoading(true);
        setError("");

        try {

            const user = await login(form);

            navigate(
                dashboardPath(user.role),
                { replace: true }
            );

        } catch (error) {

            setError(getErrorMessage(error));

        } finally {

            setLoading(false);
        }
    };

    return (

        <main className="auth-page">

            <section className="auth-card">

                <Link to="/" className="brand">
                    <Sprout size={32} />
                    AgriTrace
                </Link>

                <h1>Welcome Back</h1>

                <p className="muted">
                    Login to your AgriTrace account.
                </p>

                {error && (
                    <div className="alert alert-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="password-field">

                            <input
                                id="password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                aria-label="Toggle password visibility"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />}
                            </button>

                        </div>

                    </div>

                    <button
                        className="btn btn-primary full-width"
                        disabled={loading}
                    >
                        {loading
                            ? "Signing in..."
                            : "Sign In"}
                    </button>

                </form>

                <p className="auth-footer">

                    Don't have an account?{" "}

                    <Link to="/register">
                        Register
                    </Link>

                </p>

                <Link to="/verify" className="text-link">
                    Verify a Product
                </Link>

            </section>

        </main>
    );
}
