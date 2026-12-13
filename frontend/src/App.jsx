import { useEffect, useState } from "react";
import { Sprout } from "lucide-react";
import api from "./services/api";
import "./App.css";

function App() {

    const [status, setStatus] = useState("loading");

    useEffect(() => {
        api.get("/health")
            .then((response) => {
                setStatus(
                    response.data.success
                        ? "connected"
                        : "error"
                );
            })
            .catch((error) => {
                console.error(error);
                setStatus("error");
            });
    }, []);

    return (
        <main className="container">

            <div className="card">

                <Sprout size={70} color="#16a34a" />

                <h1>AgriTrace</h1>

                <p className="tagline">
                    From Farm to Table, Trust Every Step.
                </p>

                <p>Team HashCrew | UniHack 2026</p>

                <hr />

                <h3>System Status</h3>

                <div className="status">
                    Frontend: ✅ Running
                </div>

                <div className="status">
                    Backend & Database: {
                        status === "loading"
                            ? "⏳ Checking..."
                            : status === "connected"
                                ? "✅ Connected"
                                : "❌ Connection Failed"
                    }
                </div>

                <div className="status">
                    Blockchain: ⏳ Pending
                </div>

                <footer>
                    Phase 01 - Project Initialization
                </footer>

            </div>

        </main>
    );
}

export default App;
