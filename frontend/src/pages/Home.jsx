import { Link } from "react-router-dom";

import {
    Sprout,
    ShieldCheck,
    ScanLine,
    Truck,
    ArrowRight,
    Database,
    Blocks
} from "lucide-react";

import Navbar from "../components/Navbar";

export default function Home() {

    return (

        <>
            <Navbar />

            <main className="home-page">

                <section className="hero">

                    <div className="hero-content">

                        <span className="eyebrow">
                            BLOCKCHAIN-POWERED AGRICULTURE
                        </span>

                        <h1>
                            From Farm to Table,
                            <br />
                            <span>Trust Every Step.</span>
                        </h1>

                        <p>
                            AgriTrace connects farmers,
                            distributors, retailers and
                            consumers through transparent
                            agricultural supply chains
                            powered by Cardano.
                        </p>

                        <div className="button-group">

                            <Link
                                to="/register"
                                className="btn btn-primary"
                            >
                                Get Started
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/verify"
                                className="btn btn-outline"
                            >
                                <ScanLine size={18} />
                                Verify Product
                            </Link>

                        </div>

                    </div>

                    <div className="hero-visual">

                        <div className="hero-symbol">
                            <Sprout size={95} />
                        </div>

                        <h2>AgriTrace</h2>

                        <p>
                            Transparent Supply Chains
                        </p>

                        <div className="technology-label">
                            <Blocks size={18} />
                            Cardano Blockchain
                        </div>

                    </div>

                </section>

                <section className="features-section">

                    <div className="section-heading">

                        <span className="eyebrow">
                            OUR SOLUTION
                        </span>

                        <h2>Building Trust Through Technology</h2>

                    </div>

                    <div className="feature-grid">

                        <article className="panel">
                            <Sprout size={30} />
                            <h3>Farm Registration</h3>
                            <p>
                                Register agricultural products
                                and harvest information.
                            </p>
                        </article>

                        <article className="panel">
                            <Truck size={30} />
                            <h3>Supply Chain Tracking</h3>
                            <p>
                                Track agricultural products
                                from farms to retailers.
                            </p>
                        </article>

                        <article className="panel">
                            <ShieldCheck size={30} />
                            <h3>Blockchain Verification</h3>
                            <p>
                                Verify anchored product records
                                using Cardano transaction metadata.
                            </p>
                        </article>

                        <article className="panel">
                            <ScanLine size={30} />
                            <h3>QR Verification</h3>
                            <p>
                                Access product history using
                                unique batch QR codes.
                            </p>
                        </article>

                    </div>

                </section>

                <section className="technology-section">

                    <Database size={28} />
                    <h2>Built for Real-World Adoption</h2>
                    <p>
                        React • Node.js • MongoDB • Cardano
                    </p>

                </section>

            </main>

            <footer className="site-footer">
                AgriTrace © 2026
                <br />
                Developed by Team HashCrew | UniHack 2026
            </footer>

        </>
    );
}
