import { useState } from "react";

import {
    Link,
    NavLink,
    Outlet,
    useNavigate
} from "react-router-dom";

import {
    Sprout,
    LayoutDashboard,
    PackagePlus,
    ScanLine,
    LogOut,
    Menu,
    X
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import { dashboardPath } from "../utils/helpers";

export default function DashboardLayout() {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] =
        useState(false);

    const handleLogout = () => {

        logout();

        navigate("/login", {
            replace: true
        });
    };

    return (

        <div className="dashboard-shell">

            {menuOpen && (

                <button
                    className="sidebar-overlay"
                    aria-label="Close menu"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            <aside
                className={
                    `sidebar ${menuOpen ? "sidebar-open" : ""}`
                }
            >

                <Link to="/" className="brand">

                    <Sprout size={30} />

                    AgriTrace

                </Link>

                <div className="sidebar-role">

                    {user.role} PORTAL

                </div>

                <nav className="sidebar-nav">

                    <NavLink
                        end
                        to={dashboardPath(user.role)}
                        onClick={() => setMenuOpen(false)}
                    >
                        <LayoutDashboard size={20} />
                        Dashboard
                    </NavLink>

                    {user.role === "FARMER" && (

                        <NavLink
                            to="/farmer/batches/new"
                            onClick={() => setMenuOpen(false)}
                        >
                            <PackagePlus size={20} />
                            Register Batch
                        </NavLink>
                    )}

                    <NavLink
                        to="/verify"
                        onClick={() => setMenuOpen(false)}
                    >
                        <ScanLine size={20} />
                        Verify Product
                    </NavLink>

                </nav>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    <LogOut size={20} />
                    Logout
                </button>

                <small className="sidebar-footer">
                    Team HashCrew
                    <br />
                    UniHack 2026
                </small>

            </aside>

            <div className="dashboard-main">

                <header className="dashboard-header">

                    <button
                        className="menu-toggle"
                        aria-label="Toggle navigation"
                        onClick={() =>
                            setMenuOpen(!menuOpen)
                        }
                    >
                        {menuOpen
                            ? <X size={25} />
                            : <Menu size={25} />}
                    </button>

                    <div>
                        <strong>AgriTrace Workspace</strong>
                        <p className="muted">
                            {user.role}
                        </p>
                    </div>

                    <div className="profile">

                        <div className="avatar">
                            {user.name?.charAt(0).toUpperCase()}
                        </div>

                        <span>{user.name}</span>

                    </div>

                </header>

                <main className="dashboard-content">

                    <Outlet />

                </main>

            </div>

        </div>
    );
}
