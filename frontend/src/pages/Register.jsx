import { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import { Sprout } from "lucide-react";

import { useAuth } from "../context/AuthContext";

import {
    dashboardPath,
    getErrorMessage
} from "../utils/helpers";

export default function Register() {

    const navigate = useNavigate();

    const { register } = useAuth();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "FARMER"
    });

    const [confirmPassword, setConfirmPassword] =
        useState("");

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

        setError("");

        if (form.password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);

        try {

            const user = await register(form);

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

                <h1>Create Account</h1>

                <p className="muted">
                    Join a transparent agricultural network.
                </p>

                {error && (
                    <div className="alert alert-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label htmlFor="name">Full Name</label>

                        <input
                            id="name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            maxLength={100}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="role">Account Type</label>

                        <select
                            id="role"
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                        >
                            <option value="FARMER">
                                Farmer
                            </option>

                            <option value="DISTRIBUTOR">
                                Distributor
                            </option>

                            <option value="RETAILER">
                                Retailer
                            </option>
                        </select>

                    </div>

                    <div className="form-group">

                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            minLength={8}
                            autoComplete="new-password"
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="confirmPassword">
                            Confirm Password
                        </label>

                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={event =>
                                setConfirmPassword(
                                    event.target.value
                                )
                            }
                            required
                        />

                    </div>

                    <button
                        className="btn btn-primary full-width"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating account..."
                            : "Create Account"}
                    </button>

                </form>

                <p className="auth-footer">

                    Already registered?{" "}

                    <Link to="/login">Sign In</Link>

                </p>

            </section>

        </main>
    );
}
