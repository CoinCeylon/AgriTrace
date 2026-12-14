import {
    Routes,
    Route
} from "react-router-dom";

import ProtectedRoute
    from "./components/ProtectedRoute";

import DashboardLayout
    from "./layouts/DashboardLayout";

import Home from "./pages/Home";

import Login from "./pages/Login";

import Register from "./pages/Register";

import NotFound from "./pages/NotFound";

import FarmerDashboard
    from "./pages/farmer/FarmerDashboard";

import CreateBatch
    from "./pages/farmer/CreateBatch";

import BatchDetails
    from "./pages/farmer/BatchDetails";

import DistributorDashboard
    from "./pages/distributor/DistributorDashboard";

import RetailerDashboard
    from "./pages/retailer/RetailerDashboard";

import AdminDashboard
    from "./pages/admin/AdminDashboard";

import VerifyProduct
    from "./pages/consumer/VerifyProduct";

export default function App() {

    return (

        <Routes>

            {/* PUBLIC ROUTES */}

            <Route path="/" element={<Home />} />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/verify"
                element={<VerifyProduct />}
            />

            <Route
                path="/verify/:batchCode"
                element={<VerifyProduct />}
            />

            {/* FARMER ROUTES */}

            <Route
                element={
                    <ProtectedRoute roles={["FARMER"]} />
                }
            >

                <Route element={<DashboardLayout />}>

                    <Route
                        path="/farmer"
                        element={<FarmerDashboard />}
                    />

                    <Route
                        path="/farmer/batches/new"
                        element={<CreateBatch />}
                    />

                    <Route
                        path="/farmer/batches/:id"
                        element={<BatchDetails />}
                    />

                </Route>

            </Route>

            {/* DISTRIBUTOR ROUTES */}

            <Route
                element={
                    <ProtectedRoute roles={["DISTRIBUTOR"]} />
                }
            >

                <Route element={<DashboardLayout />}>

                    <Route
                        path="/distributor"
                        element={<DistributorDashboard />}
                    />

                </Route>

            </Route>

            {/* RETAILER ROUTES */}

            <Route
                element={
                    <ProtectedRoute roles={["RETAILER"]} />
                }
            >

                <Route element={<DashboardLayout />}>

                    <Route
                        path="/retailer"
                        element={<RetailerDashboard />}
                    />

                </Route>

            </Route>

            {/* ADMIN ROUTES */}

            <Route
                element={
                    <ProtectedRoute roles={["ADMIN"]} />
                }
            >

                <Route element={<DashboardLayout />}>

                    <Route
                        path="/admin"
                        element={<AdminDashboard />}
                    />

                </Route>

            </Route>

            <Route
                path="*"
                element={<NotFound />}
            />

        </Routes>
    );
}
