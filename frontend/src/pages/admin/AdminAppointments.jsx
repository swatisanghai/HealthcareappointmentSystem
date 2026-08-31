import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";


const AdminAppointments = () => {

    const { token } = useAuth();

    const navigate = useNavigate();


    const [appointments, setAppointments] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");

    const [statusFilter, setStatusFilter] = useState("ALL");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // ========================================================
    // FETCH APPOINTMENTS
    // ========================================================

    const fetchAppointments = async () => {

        try {

            setLoading(true);

            setError("");


            const response = await api.get(
                "/admin/appointments",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setAppointments(
                response.data || []
            );


        } catch (error) {

            console.error(
                "Error loading admin appointments:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Unable to load appointments."
            );


        } finally {

            setLoading(false);

        }

    };


    // ========================================================
    // LOAD
    // ========================================================

    useEffect(() => {

        if (token) {

            fetchAppointments();

        }

    }, [token]);


    // ========================================================
    // FORMAT DATE
    // ========================================================

    const formatDate = (date) => {

        if (!date) {
            return "N/A";
        }

        return new Date(date).toLocaleDateString(
            "en-US",
            {
                year: "numeric",
                month: "short",
                day: "numeric"
            }
        );

    };


    // ========================================================
    // FORMAT TIME
    // ========================================================

    const formatTime = (date) => {

        if (!date) {
            return "N/A";
        }

        return new Date(date).toLocaleTimeString(
            "en-US",
            {
                hour: "numeric",
                minute: "2-digit"
            }
        );

    };


    // ========================================================
    // FILTER APPOINTMENTS
    // ========================================================

    const filteredAppointments =
        appointments.filter((appointment) => {

            const search =
                searchTerm
                    .trim()
                    .toLowerCase();


            // Patient name
            const patientName =
                appointment.patient?.user?.name || "";


            // Doctor name
            const doctorName =
                appointment.doctor?.user?.name || "";


            // Search by patient OR doctor
            const matchesSearch =
                !search ||
                patientName
                    .toLowerCase()
                    .includes(search) ||
                doctorName
                    .toLowerCase()
                    .includes(search);


            // Filter by appointment status
            const matchesStatus =
                statusFilter === "ALL" ||
                appointment.status === statusFilter;


            return (
                matchesSearch &&
                matchesStatus
            );

        });


    // ========================================================
    // CLEAR FILTERS
    // ========================================================

    const clearFilters = () => {

        setSearchTerm("");

        setStatusFilter("ALL");

    };


    // ========================================================
    // LOADING
    // ========================================================

    if (loading) {

        return (

            <DashboardLayout>

                <div className="mx-auto max-w-7xl">

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">
                            Loading appointments...
                        </p>

                    </div>

                </div>

            </DashboardLayout>

        );

    }


    // ========================================================
    // PAGE
    // ========================================================

    return (

        <DashboardLayout>

            <div className="mx-auto max-w-7xl space-y-6">


                {/* ================================================= */}
                {/* HEADER */}
                {/* ================================================= */}

                <div>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/admin")
                        }
                        className="mb-5 rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
                    >

                        ← Back to Admin Dashboard

                    </button>


                    <h1 className="text-3xl font-bold text-slate-800">

                        Appointment Management

                    </h1>


                    <p className="mt-1 text-slate-500">

                        View and monitor all appointments in the healthcare system.

                    </p>

                </div>


                {/* ================================================= */}
                {/* ERROR */}
                {/* ================================================= */}

                {error && (

                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                        {error}

                    </div>

                )}


                {/* ================================================= */}
                {/* APPOINTMENTS */}
                {/* ================================================= */}

                <div className="rounded-xl bg-white shadow-sm">


                    {/* ================================================= */}
                    {/* SEARCH / FILTER */}
                    {/* ================================================= */}

                    <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">

                        <div className="flex flex-col gap-3 md:flex-row">


                            {/* SEARCH */}

                            <div className="flex-1">

                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(event) =>
                                        setSearchTerm(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Search by patient or doctor name..."
                                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                            </div>


                            {/* STATUS FILTER */}

                            <div className="md:w-52">

                                <select
                                    value={statusFilter}
                                    onChange={(event) =>
                                        setStatusFilter(
                                            event.target.value
                                        )
                                    }
                                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                >

                                    <option value="ALL">
                                        All Statuses
                                    </option>

                                    <option value="SCHEDULED">
                                        Scheduled
                                    </option>

                                    <option value="CONFIRMED">
                                        Confirmed
                                    </option>

                                    <option value="COMPLETED">
                                        Completed
                                    </option>

                                    <option value="CANCELLED">
                                        Cancelled
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* RESULT COUNT */}

                        <p className="mt-3 text-sm text-slate-500">

                            Showing{" "}

                            <span className="font-medium text-slate-700">

                                {filteredAppointments.length}

                            </span>{" "}

                            of{" "}

                            <span className="font-medium text-slate-700">

                                {appointments.length}

                            </span>{" "}

                            appointments

                        </p>

                    </div>


                    {/* ================================================= */}
                    {/* EMPTY / NO MATCH */}
                    {/* ================================================= */}

                    {appointments.length === 0 ? (

                        <div className="p-10 text-center">

                            <div className="text-4xl">
                                📅
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-slate-800">

                                No appointments found

                            </h3>

                            <p className="mt-2 text-sm text-slate-500">

                                There are currently no appointments in the system.

                            </p>

                        </div>

                    ) : filteredAppointments.length === 0 ? (

                        <div className="p-10 text-center">

                            <div className="text-4xl">
                                🔎
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-slate-800">

                                No matching appointments

                            </h3>

                            <p className="mt-2 text-sm text-slate-500">

                                Try changing your search or status filter.

                            </p>


                            <button
                                type="button"
                                onClick={clearFilters}
                                className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                            >

                                Clear Filters

                            </button>

                        </div>

                    ) : (

                        /* ================================================= */
                        /* TABLE */
                        /* ================================================= */

                        <div className="overflow-x-auto">

                            <table className="min-w-full divide-y divide-slate-200">


                                <thead className="bg-slate-50">

                                    <tr>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            ID
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Patient
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Doctor
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Date
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Time
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Status
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Action
                                        </th>

                                    </tr>

                                </thead>


                                <tbody className="divide-y divide-slate-200 bg-white">

                                    {filteredAppointments.map(
                                        (appointment) => (

                                            <tr
                                                key={appointment.id}
                                                className="hover:bg-slate-50"
                                            >


                                                {/* ID */}

                                                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-700">

                                                    #{appointment.id}

                                                </td>


                                                {/* PATIENT */}

                                                <td className="whitespace-nowrap px-6 py-4">

                                                    <p className="text-sm font-medium text-slate-800">

                                                        {appointment.patient?.user?.name ||
                                                            "Patient"}

                                                    </p>

                                                    <p className="text-xs text-slate-500">

                                                        {appointment.patient?.user?.email ||
                                                            "No email"}

                                                    </p>

                                                </td>


                                                {/* DOCTOR */}

                                                <td className="whitespace-nowrap px-6 py-4">

                                                    <p className="text-sm font-medium text-slate-800">

                                                        {appointment.doctor?.user?.name ||
                                                            "Doctor"}

                                                    </p>

                                                    <p className="text-xs text-slate-500">

                                                        {appointment.doctor?.user?.email ||
                                                            "No email"}

                                                    </p>

                                                </td>


                                                {/* DATE */}

                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-700">

                                                    {formatDate(
                                                        appointment.date
                                                    )}

                                                </td>


                                                {/* TIME */}

                                                <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-700">

                                                    {formatTime(
                                                        appointment.date
                                                    )}

                                                </td>


                                                {/* STATUS */}

                                                <td className="whitespace-nowrap px-6 py-4">

                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                                                            appointment.status === "CONFIRMED"
                                                                ? "bg-green-100 text-green-700"
                                                                : appointment.status === "COMPLETED"
                                                                    ? "bg-blue-100 text-blue-700"
                                                                    : appointment.status === "CANCELLED"
                                                                        ? "bg-red-100 text-red-700"
                                                                        : appointment.status === "SCHEDULED"
                                                                            ? "bg-yellow-100 text-yellow-700"
                                                                            : "bg-slate-100 text-slate-700"
                                                        }`}
                                                    >

                                                        {appointment.status}

                                                    </span>

                                                </td>


                                                {/* ACTION */}

                                                <td className="whitespace-nowrap px-6 py-4">

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/appointments/${appointment.id}`
                                                            )
                                                        }
                                                        className="rounded-lg border border-blue-300 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                                                    >

                                                        View

                                                    </button>

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </DashboardLayout>

    );

};


export default AdminAppointments;