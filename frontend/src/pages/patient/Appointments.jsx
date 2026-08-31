import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";


const Appointments = () => {

    const { token } = useAuth();
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cancellingId, setCancellingId] = useState(null);


    // Get patient's appointments
    const fetchAppointments = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/appointments/my",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAppointments(response.data);

        } catch (error) {

            console.error(
                "Error fetching appointments:",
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


    useEffect(() => {

        if (token) {
            fetchAppointments();
        }

    }, [token]);


    // Cancel appointment
    const handleCancel = async (appointmentId) => {

        const confirmed = window.confirm(
            "Are you sure you want to cancel this appointment?"
        );


        if (!confirmed) {
            return;
        }


        try {

            setCancellingId(appointmentId);
            setError("");


            await api.put(
                `/appointments/${appointmentId}/cancel`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            // Refresh appointments
            await fetchAppointments();


        } catch (error) {

            console.error(
                "Error cancelling appointment:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to cancel appointment."
            );

        } finally {

            setCancellingId(null);

        }

    };


    // Format date
    const formatDate = (date) => {

        return new Date(date).toLocaleDateString(
            "en-US",
            {
                year: "numeric",
                month: "long",
                day: "numeric"
            }
        );

    };


    // Format time
    const formatTime = (date) => {

        return new Date(date).toLocaleTimeString(
            "en-US",
            {
                hour: "numeric",
                minute: "2-digit"
            }
        );

    };


    // Status styling
    const getStatusClass = (status) => {

        switch (status) {

            case "PENDING":
                return "bg-yellow-100 text-yellow-700";

            case "APPROVED":
                return "bg-green-100 text-green-700";

            case "COMPLETED":
                return "bg-blue-100 text-blue-700";

            case "REJECTED":
                return "bg-red-100 text-red-700";

            case "CANCELLED":
                return "bg-gray-100 text-gray-600";

            default:
                return "bg-gray-100 text-gray-600";

        }

    };


    // Loading state
    if (loading) {

        return (

            <div className="flex items-center justify-center py-12">

                <p className="text-gray-500">
                    Loading appointments...
                </p>

            </div>

        );

    }


    return (

        <div className="space-y-6">

            {/* Header */}

            <div>

                <button
                    type="button"
                    onClick={() => navigate("/patient")}
                    className="mb-5 rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
                >
                    ← Back to Patient Dashboard
                </button>

                <h1 className="text-2xl font-bold text-gray-800">
                    My Appointments
                </h1>

                <p className="mt-1 text-gray-500">
                    View and manage your healthcare appointments.
                </p>

            </div>


            {/* Error */}

            {error && (

                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">

                    {error}

                </div>

            )}


            {/* No appointments */}

            {appointments.length === 0 && !error && (

                <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                    <h2 className="text-lg font-semibold text-gray-700">
                        No appointments found
                    </h2>

                    <p className="mt-2 text-gray-500">
                        You don't have any appointments yet.
                    </p>

                </div>

            )}


            {/* Appointment cards */}

            {appointments.length > 0 && (

                <div className="grid gap-5">

                    {appointments.map((appointment) => (

                        <div
                            key={appointment.id}
                            className="rounded-xl bg-white p-6 shadow-sm border border-gray-100"
                        >

                            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">


                                {/* Appointment information */}

                                <div className="space-y-3">

                                    <div>

                                        <h2 className="text-lg font-semibold text-gray-800">

                                            Dr.{" "}

                                            {appointment.doctor?.user?.name ||
                                                "Unknown Doctor"}

                                        </h2>

                                        {appointment.doctor?.specialization && (

                                            <p className="text-sm text-gray-500">

                                                {appointment.doctor.specialization}

                                            </p>

                                        )}

                                    </div>


                                    <div className="grid gap-2 sm:grid-cols-2">

                                        <div>

                                            <p className="text-xs font-medium uppercase text-gray-400">
                                                Date
                                            </p>

                                            <p className="text-sm text-gray-700">
                                                {formatDate(appointment.date)}
                                            </p>

                                        </div>


                                        <div>

                                            <p className="text-xs font-medium uppercase text-gray-400">
                                                Time
                                            </p>

                                            <p className="text-sm text-gray-700">
                                                {formatTime(appointment.date)}
                                            </p>

                                        </div>

                                    </div>


                                    {appointment.notes && (

                                        <div>

                                            <p className="text-xs font-medium uppercase text-gray-400">
                                                Notes
                                            </p>

                                            <p className="text-sm text-gray-700">
                                                {appointment.notes}
                                            </p>

                                        </div>

                                    )}

                                </div>


                                {/* Status + action */}

                                <div className="flex flex-col items-start gap-3 md:items-end">

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                                            appointment.status
                                        )}`}
                                    >
                                        {appointment.status}
                                    </span>


                                    {/* Cancel only when allowed */}

                                    {(appointment.status === "PENDING" ||
                                        appointment.status === "APPROVED") && (

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleCancel(
                                                    appointment.id
                                                )
                                            }
                                            disabled={
                                                cancellingId ===
                                                appointment.id
                                            }
                                            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                                        >

                                            {cancellingId ===
                                            appointment.id
                                                ? "Cancelling..."
                                                : "Cancel Appointment"}

                                        </button>

                                    )}

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};


export default Appointments;

