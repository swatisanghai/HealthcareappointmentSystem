import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";


const PatientDashboard = () => {

    const { token } = useAuth();
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [notifications, setNotifications] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // Fetch patient dashboard data
    const fetchDashboardData = async () => {

        try {

            setLoading(true);
            setError("");

            const [appointmentsResponse, notificationsResponse] =
                await Promise.all([

                    api.get(
                        "/appointments/my",
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    ),

                    api.get(
                        "/notifications",
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    )

                ]);


            setAppointments(
                appointmentsResponse.data
            );

            setNotifications(
                notificationsResponse.data
            );


        } catch (error) {

            console.error(
                "Error fetching patient dashboard data:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load dashboard information."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        if (token) {
            fetchDashboardData();
        }

    }, [token]);


    const upcomingAppointments = appointments.filter(
        (appointment) =>
            appointment.status === "APPROVED"
    ).length;


    const pendingAppointments = appointments.filter(
        (appointment) =>
            appointment.status === "PENDING"
    ).length;


    const completedAppointments = appointments.filter(
        (appointment) =>
            appointment.status === "COMPLETED"
    ).length;


    const unreadNotifications = notifications.filter(
        (notification) =>
            !notification.isRead
    ).length;


    return (

        <DashboardLayout>

            <div className="space-y-6">

                {/* Header */}

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">
                        Patient Dashboard
                    </h1>

                    <p className="mt-2 text-slate-600">
                        Welcome to your healthcare dashboard.
                    </p>

                </div>


                {/* Error */}

                {error && (

                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                        {error}

                    </div>

                )}


                {/* Dashboard Cards */}

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">


                    {/* Upcoming Appointments */}

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/patient/appointments")
                        }
                        className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >

                        <p className="text-sm font-medium text-slate-500">
                            Upcoming Appointments
                        </p>

                        <p className="mt-2 text-3xl font-bold text-green-600">

                            {loading
                                ? "..."
                                : upcomingAppointments}

                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                            Scheduled appointments
                        </p>

                    </button>


                    {/* Pending Appointments */}

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/patient/appointments")
                        }
                        className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >

                        <p className="text-sm font-medium text-slate-500">
                            Pending Appointments
                        </p>

                        <p className="mt-2 text-3xl font-bold text-yellow-600">

                            {loading
                                ? "..."
                                : pendingAppointments}

                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                            Awaiting confirmation
                        </p>

                    </button>


                    {/* Completed Appointments */}

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/patient/appointments")
                        }
                        className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >

                        <p className="text-sm font-medium text-slate-500">
                            Completed
                        </p>

                        <p className="mt-2 text-3xl font-bold text-blue-600">

                            {loading
                                ? "..."
                                : completedAppointments}

                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                            Completed appointments
                        </p>

                    </button>


                    {/* Notifications */}

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/patient/notifications")
                        }
                        className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >

                        <p className="text-sm font-medium text-slate-500">
                            Notifications
                        </p>

                        <p className="mt-2 text-3xl font-bold text-purple-600">

                            {loading
                                ? "..."
                                : unreadNotifications}

                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                            Unread notifications
                        </p>

                    </button>


                </div>


                {/* Quick Actions */}

                <div className="rounded-xl bg-white p-6 shadow-sm">

                    <h2 className="text-lg font-semibold text-slate-800">
                        Quick Actions
                    </h2>

                    <div className="mt-4 flex flex-wrap gap-3">

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/patient/book-appointment")
                            }
                            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                            Book Appointment
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/patient/appointments")
                            }
                            className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            View My Appointments
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/patient/notifications")
                            }
                            className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                            View Notifications
                        </button>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

};


export default PatientDashboard;