import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";
import { useNavigate } from "react-router-dom";

const DoctorAppointments = () => {

    const { token } = useAuth();

    const [appointments, setAppointments] = useState([]);

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();


    // Get doctor's appointments
    const fetchAppointments = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/appointments/doctor",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAppointments(response.data);

        } catch (error) {

            console.error(
                "Error fetching doctor appointments:",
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


    // Update appointment status
    const handleStatusUpdate = async (
        appointmentId,
        status
    ) => {

        try {

            setUpdating(true);
            setError("");
            setMessage("");


            const response = await api.put(
                `/appointments/${appointmentId}/status`,
                {
                    status
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );


            setMessage(
                response.data?.message ||
                "Appointment status updated successfully."
            );


            await fetchAppointments();

        } catch (error) {

            console.error(
                "Error updating appointment status:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to update appointment status."
            );

        } finally {

            setUpdating(false);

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
                return "bg-blue-100 text-blue-700";

            case "COMPLETED":
                return "bg-green-100 text-green-700";

            case "REJECTED":
                return "bg-red-100 text-red-700";

            case "CANCELLED":
                return "bg-slate-100 text-slate-600";

            default:
                return "bg-slate-100 text-slate-600";

        }

    };


    return (

        <DashboardLayout>

            <div className="mx-auto max-w-6xl space-y-6">

                {/* Header */}

                <div>
                    <button
                        type="button"
                        onClick={() => navigate("/doctor")}
                        className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        ← Back to Doctor Dashboard
                    </button>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Appointments
                    </h1>

                    <p className="mt-1 text-slate-500">
                        View and manage your patient appointments.
                    </p>

                </div>


                {/* Success */}

                {message && (

                    <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">

                        {message}

                    </div>

                )}


                {/* Error */}

                {error && (

                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                        {error}

                    </div>

                )}


                {/* Loading */}

                {loading ? (

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">
                            Loading appointments...
                        </p>

                    </div>

                ) : appointments.length === 0 ? (

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <h2 className="text-lg font-semibold text-slate-800">
                            No appointments
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            You currently have no appointments.
                        </p>

                    </div>

                ) : (

                    <div className="space-y-4">

                        {appointments.map((appointment) => (

                            <div
                                key={appointment.id}
                                className="rounded-xl bg-white p-6 shadow-sm"
                            >

                                {/* Top section */}

                                <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-start md:justify-between">

                                    <div>

                                        <h2 className="text-lg font-semibold text-slate-800">

                                            {appointment.patient?.user?.name ||
                                                "Patient"}

                                        </h2>

                                        <p className="mt-1 text-sm text-slate-500">

                                            {appointment.patient?.user?.email ||
                                                "No email available"}

                                        </p>

                                    </div>


                                    <span
                                        className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                                            appointment.status
                                        )}`}
                                    >

                                        {appointment.status}

                                    </span>

                                </div>


                                {/* Appointment details */}

                                <div className="grid gap-5 py-5 md:grid-cols-3">

                                    {/* Date */}

                                    <div>

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                            Date
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-slate-700">

                                            {formatDate(
                                                appointment.date
                                            )}

                                        </p>

                                    </div>


                                    {/* Time */}

                                    <div>

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                            Time
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-slate-700">

                                            {formatTime(
                                                appointment.date
                                            )}

                                        </p>

                                    </div>


                                    {/* Appointment ID */}

                                    <div>

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                            Appointment ID
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-slate-700">

                                            #{appointment.id}

                                        </p>

                                    </div>

                                </div>


                                {/* Notes */}

                                {appointment.notes && (

                                    <div className="rounded-lg bg-slate-50 p-4">

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                            Patient Notes
                                        </p>

                                        <p className="mt-1 text-sm text-slate-700">

                                            {appointment.notes}

                                        </p>

                                    </div>

                                )}


                                {/* Actions */}

                                <div className="mt-5 flex flex-wrap gap-3">

                                    {/* PENDING */}

                                    {appointment.status === "PENDING" && (

                                        <>

                                            <button
                                                type="button"
                                                disabled={updating}
                                                onClick={() =>
                                                    handleStatusUpdate(
                                                        appointment.id,
                                                        "APPROVED"
                                                    )
                                                }
                                                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                Approve
                                            </button>

                                            {/* {appointment.status === "COMPLETED" && (

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            navigate(
                                                                `/doctor/appointments/${appointment.id}/medical-record`
                                                            )
                                                        }
                                                        className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
                                                    >
                                                        Create Medical Record
                                                    </button>

                                                )} */}


                                            

                                            <button
                                                type="button"
                                                disabled={updating}
                                                onClick={() =>
                                                    handleStatusUpdate(
                                                        appointment.id,
                                                        "CANCELLED"
                                                    )
                                                }
                                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                Cancel
                                            </button>

                                        </>

                                    )}


                                    {/* APPROVED */}

                                    {appointment.status === "APPROVED" && (

                                        <>

                                            <button
                                                type="button"
                                                disabled={updating}
                                                onClick={() =>
                                                    handleStatusUpdate(
                                                        appointment.id,
                                                        "COMPLETED"
                                                    )
                                                }
                                                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                Mark Completed
                                            </button>


                                            <button
                                                type="button"
                                                disabled={updating}
                                                onClick={() =>
                                                    handleStatusUpdate(
                                                        appointment.id,
                                                        "CANCELLED"
                                                    )
                                                }
                                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                Cancel
                                            </button>

                                        </>

                                    )}

                                    {/* COMPLETED */}

                                    {appointment.status === "COMPLETED" && (

                                        <>

                                            {/* No medical record yet */}

                                            {!appointment.medicalRecord && (

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        navigate(
                                                            `/doctor/appointments/${appointment.id}/medical-record`
                                                        )
                                                    }
                                                    className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
                                                >
                                                    Create Medical Record
                                                </button>

                                            )}


                                            {/* Medical record already exists */}

                                            {appointment.medicalRecord && (

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        navigate(
                                                            `/doctor/appointments/${appointment.id}/medical-record`
                                                        )
                                                    }
                                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                                                >
                                                    Edit Medical Record
                                                </button>

                                            )}

                                        </>

                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </DashboardLayout>

    );

};


export default DoctorAppointments;