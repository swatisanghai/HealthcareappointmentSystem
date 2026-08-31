import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";


const AdminAppointmentDetails = () => {

    const { token } = useAuth();

    const navigate = useNavigate();

    const { appointmentId } = useParams();


    const [appointment, setAppointment] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [status, setStatus] = useState("");

    const [updatingStatus, setUpdatingStatus] = useState(false);

    const [statusMessage, setStatusMessage] = useState("");


    // ========================================================
    // UPDATE APPOINTMENT STATUS
    // ========================================================

    const handleStatusUpdate = async () => {

        try {

            setUpdatingStatus(true);

            setStatusMessage("");


            const response = await api.patch(
                `/admin/appointments/${appointment.id}/status`,
                {
                    status
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setAppointment(
                response.data.appointment
            );


            setStatus(
                response.data.appointment.status
            );


            setStatusMessage(
                "Appointment status updated successfully."
            );


        } catch (error) {

            console.error(
                "Error updating appointment status:",
                error
            );


            setStatusMessage(
                error.response?.data?.message ||
                "Unable to update appointment status."
            );


        } finally {

            setUpdatingStatus(false);

        }

    };


    // ========================================================
    // FETCH APPOINTMENT
    // ========================================================

    const fetchAppointment = async () => {

        try {

            setLoading(true);

            setError("");


            const response = await api.get(
                `/admin/appointments/${appointmentId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setAppointment(
                response.data
            );


            // Set current appointment status
            setStatus(
                response.data.status
            );


        } catch (error) {

            console.error(
                "Error loading appointment:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Unable to load appointment details."
            );


        } finally {

            setLoading(false);

        }

    };


    // ========================================================
    // LOAD APPOINTMENT
    // ========================================================

    useEffect(() => {

        if (token && appointmentId) {

            fetchAppointment();

        }

    }, [token, appointmentId]);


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
                month: "long",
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
    // STATUS STYLE
    // ========================================================

    const getStatusClass = (status) => {

        switch (status) {

            case "CONFIRMED":

                return "bg-green-100 text-green-700";


            case "PENDING":

                return "bg-yellow-100 text-yellow-700";


            case "CANCELLED":

                return "bg-red-100 text-red-700";


            case "COMPLETED":

                return "bg-blue-100 text-blue-700";


            default:

                return "bg-slate-100 text-slate-700";

        }

    };


    // ========================================================
    // LOADING
    // ========================================================

    if (loading) {

        return (

            <DashboardLayout>

                <div className="mx-auto max-w-5xl">

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">

                            Loading appointment details...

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

            <div className="mx-auto max-w-5xl space-y-6">


                {/* ================================================= */}
                {/* HEADER */}
                {/* ================================================= */}

                <div>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/admin/appointments")
                        }
                        className="mb-5 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
                    >

                        ← Back to Appointments

                    </button>


                    <h1 className="text-3xl font-bold text-slate-800">

                        Appointment Details

                    </h1>


                    <p className="mt-1 text-slate-500">

                        View and manage information about this appointment.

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


                {appointment && (

                    <>


                        {/* ================================================= */}
                        {/* MANAGE APPOINTMENT STATUS */}
                        {/* ================================================= */}

                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="text-lg font-semibold text-slate-800">

                                Manage Appointment Status

                            </h2>


                            <p className="mt-1 text-sm text-slate-500">

                                Update the current status of this appointment.

                            </p>


                            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">


                                {/* STATUS SELECT */}

                                <select
                                    value={status}
                                    onChange={(event) =>
                                        setStatus(
                                            event.target.value
                                        )
                                    }
                                    className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                >

                                    <option value="PENDING">

                                        Pending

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


                                {/* UPDATE BUTTON */}

                                <button
                                    type="button"
                                    onClick={handleStatusUpdate}
                                    disabled={updatingStatus}
                                    className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >

                                    {updatingStatus
                                        ? "Updating..."
                                        : "Update Status"
                                    }

                                </button>

                            </div>


                            {/* STATUS MESSAGE */}

                            {statusMessage && (

                                <p className="mt-4 text-sm text-slate-600">

                                    {statusMessage}

                                </p>

                            )}

                        </div>


                        {/* ================================================= */}
                        {/* APPOINTMENT INFORMATION */}
                        {/* ================================================= */}

                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="text-xl font-semibold text-slate-800">

                                Appointment Information

                            </h2>


                            <div className="mt-6 grid gap-5 md:grid-cols-2">


                                {/* APPOINTMENT ID */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Appointment ID

                                    </p>


                                    <p className="mt-1 text-sm font-medium text-slate-800">

                                        #{appointment.id}

                                    </p>

                                </div>


                                {/* STATUS */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Status

                                    </p>


                                    <div className="mt-2">

                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClass(
                                                appointment.status
                                            )}`}
                                        >

                                            {appointment.status}

                                        </span>

                                    </div>

                                </div>


                                {/* DATE */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Date

                                    </p>


                                    <p className="mt-1 text-sm text-slate-700">

                                        {formatDate(
                                            appointment.date
                                        )}

                                    </p>

                                </div>


                                {/* TIME */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Time

                                    </p>


                                    <p className="mt-1 text-sm text-slate-700">

                                        {formatTime(
                                            appointment.date
                                        )}

                                    </p>

                                </div>


                            </div>

                        </div>


                        {/* ================================================= */}
                        {/* PATIENT INFORMATION */}
                        {/* ================================================= */}

                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="text-xl font-semibold text-slate-800">

                                Patient Information

                            </h2>


                            <div className="mt-6 grid gap-5 md:grid-cols-2">


                                {/* NAME */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Name

                                    </p>


                                    <p className="mt-1 text-sm font-medium text-slate-800">

                                        {
                                            appointment
                                                .patient
                                                ?.user
                                                ?.name ||

                                            "Unknown Patient"
                                        }

                                    </p>

                                </div>


                                {/* EMAIL */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Email

                                    </p>


                                    <p className="mt-1 text-sm text-slate-700">

                                        {
                                            appointment
                                                .patient
                                                ?.user
                                                ?.email ||

                                            "No email available"
                                        }

                                    </p>

                                </div>


                                {/* PATIENT ID */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Patient ID

                                    </p>


                                    <p className="mt-1 text-sm text-slate-700">

                                        #
                                        {
                                            appointment
                                                .patient
                                                ?.id ||

                                            "N/A"
                                        }

                                    </p>

                                </div>


                            </div>

                        </div>


                        {/* ================================================= */}
                        {/* DOCTOR INFORMATION */}
                        {/* ================================================= */}

                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="text-xl font-semibold text-slate-800">

                                Doctor Information

                            </h2>


                            <div className="mt-6 grid gap-5 md:grid-cols-2">


                                {/* NAME */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Name

                                    </p>


                                    <p className="mt-1 text-sm font-medium text-slate-800">

                                        {
                                            appointment
                                                .doctor
                                                ?.user
                                                ?.name ||

                                            "Unknown Doctor"
                                        }

                                    </p>

                                </div>


                                {/* EMAIL */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Email

                                    </p>


                                    <p className="mt-1 text-sm text-slate-700">

                                        {
                                            appointment
                                                .doctor
                                                ?.user
                                                ?.email ||

                                            "No email available"
                                        }

                                    </p>

                                </div>


                                {/* DOCTOR ID */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Doctor ID

                                    </p>


                                    <p className="mt-1 text-sm text-slate-700">

                                        #
                                        {
                                            appointment
                                                .doctor
                                                ?.id ||

                                            "N/A"
                                        }

                                    </p>

                                </div>


                                {/* SPECIALIZATION */}

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Specialization

                                    </p>


                                    <p className="mt-1 text-sm text-slate-700">

                                        {
                                            appointment
                                                .doctor
                                                ?.specialization ||

                                            "Not specified"
                                        }

                                    </p>

                                </div>


                            </div>

                        </div>


                        {/* ================================================= */}
                        {/* APPOINTMENT NOTES */}
                        {/* ================================================= */}

                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <h2 className="text-xl font-semibold text-slate-800">

                                Appointment Notes

                            </h2>


                            <p className="mt-4 text-sm leading-6 text-slate-600">

                                {
                                    appointment.notes ||

                                    "No notes available for this appointment."
                                }

                            </p>

                        </div>


                    </>

                )}

            </div>

        </DashboardLayout>

    );

};


export default AdminAppointmentDetails;