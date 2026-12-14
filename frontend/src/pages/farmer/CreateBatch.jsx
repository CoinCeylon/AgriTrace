import { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import {
    ArrowLeft,
    Save,
    Sprout
} from "lucide-react";

import {
    createBatch
} from "../../services/batchService";

import {
    getErrorMessage,
    today
} from "../../utils/helpers";

export default function CreateBatch() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        productName: "",
        farmLocation: "",
        harvestDate: today(),
        quantity: "",
        unit: "kg"
    });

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

            const data = await createBatch({
                ...form,
                quantity: Number(form.quantity)
            });

            navigate(
                `/farmer/batches/${data.batch._id}`
            );

        } catch (error) {

            setError(getErrorMessage(error));

        } finally {

            setLoading(false);
        }
    };

    return (

        <>

            <Link
                to="/farmer"
                className="text-link"
            >
                <ArrowLeft size={18} />
                Back to Dashboard
            </Link>

            <div className="page-heading">

                <div>

                    <h1>Register Agricultural Batch</h1>

                    <p className="muted">
                        Enter your harvest information.
                    </p>

                </div>

            </div>

            <section className="panel form-panel">

                <div className="panel-heading">

                    <Sprout size={28} />

                    <h2>Product Information</h2>

                </div>

                {error && (
                    <div className="alert alert-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label htmlFor="productName">
                            Product Name
                        </label>

                        <input
                            id="productName"
                            name="productName"
                            placeholder="e.g. Carrot"
                            value={form.productName}
                            onChange={handleChange}
                            maxLength={100}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="farmLocation">
                            Farm Location
                        </label>

                        <input
                            id="farmLocation"
                            name="farmLocation"
                            placeholder="e.g. Nuwara Eliya"
                            value={form.farmLocation}
                            onChange={handleChange}
                            maxLength={200}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="harvestDate">
                            Harvest Date
                        </label>

                        <input
                            id="harvestDate"
                            type="date"
                            name="harvestDate"
                            max={today()}
                            value={form.harvestDate}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="form-grid">

                        <div className="form-group">

                            <label htmlFor="quantity">
                                Quantity
                            </label>

                            <input
                                id="quantity"
                                type="number"
                                name="quantity"
                                min="0.01"
                                step="0.01"
                                value={form.quantity}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label htmlFor="unit">
                                Unit
                            </label>

                            <select
                                id="unit"
                                name="unit"
                                value={form.unit}
                                onChange={handleChange}
                            >
                                <option value="kg">
                                    Kilograms
                                </option>

                                <option value="g">
                                    Grams
                                </option>

                                <option value="ton">
                                    Tons
                                </option>

                                <option value="units">
                                    Units
                                </option>
                            </select>

                        </div>

                    </div>

                    <div className="alert alert-info">
                        A unique batch code and SHA-256
                        hash will be generated by the server.
                    </div>

                    <div className="button-group">

                        <button
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            <Save size={18} />

                            {loading
                                ? "Registering..."
                                : "Register Batch"}
                        </button>

                        <Link
                            className="btn btn-outline"
                            to="/farmer"
                        >
                            Cancel
                        </Link>

                    </div>

                </form>

            </section>

        </>
    );
}
