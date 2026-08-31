import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";


const DoctorDashboard = () => {

    const { token, user } = useAuth();

    const navigate = useNavigate();


    const [appointments, setAppointments] = useState([]);

    const [unreadNotifications, setUnreadNotifications] = useState(0);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // Fetch dashboard data
    const fetchDashboardData = async () => {

        try {

            setLoading(true);
            setError("");


            // Get doctor's appointments
            const appointmentsResponse = await api.get(
                "/appointments/doctor",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            // Get unread notifications
            const notificationsResponse = await api.get(
                "/notifications/unread",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setAppointments(
                appointmentsResponse.data || []
            );


            setUnreadNotifications(
                notificationsResponse.data?.length || 0
            );


        } catch (error) {

            console.error(
                "Error loading doctor dashboard:",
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


    // Appointment counts

    const pendingAppointments =
        appointments.filter(
            (appointment) =>
                appointment.status === "PENDING"
        ).length;


    const completedAppointments =
        appointments.filter(
            (appointment) =>
                appointment.status === "COMPLETED"
        ).length;


    const upcomingAppointments =
        appointments.filter(
            (appointment) => {

                if (
                    appointment.status !== "APPROVED"
                ) {
                    return false;
                }


                return new Date(
                    appointment.date
                ) >= new Date();

            }
        ).length;


    // Today's appointments

    const today = new Date();

    const todayAppointments =
        appointments
            .filter((appointment) => {

                const appointmentDate =
                    new Date(appointment.date);


                return (
                    appointmentDate.getFullYear() ===
                        today.getFullYear() &&

                    appointmentDate.getMonth() ===
                        today.getMonth() &&

                    appointmentDate.getDate() ===
                        today.getDate()
                );

            })
            .sort(
                (a, b) =>
                    new Date(a.date) -
                    new Date(b.date)
            );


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


    return (

        <DashboardLayout>

            <div className="space-y-6">

                {/* Header */}

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">

                        Welcome
                        {user?.name
                            ? `, ${user.name}`
                            : ""}

                    </h1>

                    <p className="mt-2 text-slate-600">

                        Manage your appointments,
                        availability, and patient care.

                    </p>

                </div>


                {/* Error */}

                {error && (

                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                        {error}

                    </div>

                )}


                {/* Dashboard Cards */}

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                    {/* Pending */}


                        <button
                            type="button"
                            onClick={() => navigate("/doctor/appointments")}
                            className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >

                            <p className="text-sm font-medium text-slate-500">
                                Pending Appointments
                            </p>

                            <p className="mt-2 text-3xl font-bold text-blue-600">

                                {loading
                                    ? "..."
                                    : pendingAppointments}

                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Awaiting your response
                            </p>

                        </button>


                    {/* Upcoming */}

                        <button
                            type="button"
                            onClick={() => navigate("/doctor/appointments")}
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

                    {/* Completed */}

                        <button
                            type="button"
                            onClick={() => navigate("/doctor/appointments")}
                            className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >

                            <p className="text-sm font-medium text-slate-500">
                                Completed
                            </p>

                            <p className="mt-2 text-3xl font-bold text-purple-600">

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
                            onClick={() => navigate("/doctor/notifications")}
                            className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >

                        <p className="text-sm font-medium text-slate-500">
                            Notifications
                        </p>

                        <p className="mt-2 text-3xl font-bold text-orange-500">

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

                    <h2 className="text-xl font-semibold text-slate-800">
                        Quick Actions
                    </h2>


                    <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">

                        {/* Availability */}

                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/doctor/availability"
                                )
                            }
                            className="rounded-lg border border-slate-200 p-4 text-left transition hover:border-blue-300 hover:bg-blue-50"
                        >

                            <p className="font-medium text-slate-800">
                                Manage Availability
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Set your working days and hours.
                            </p>

                        </button>


                        {/* Appointments */}

                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/doctor/appointments"
                                )
                            }
                            className="rounded-lg border border-slate-200 p-4 text-left transition hover:border-blue-300 hover:bg-blue-50"
                        >

                            <p className="font-medium text-slate-800">
                                View Appointments
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Review and manage patient appointments.
                            </p>

                        </button>


                        {/* Patient Records */}

                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/doctor/patient-records"
                                )
                            }
                            className="rounded-lg border border-slate-200 p-4 text-left transition hover:border-blue-300 hover:bg-blue-50"
                        >

                            <p className="font-medium text-slate-800">
                                Patient Records
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                View patient medical records.
                            </p>

                        </button>


                        {/* Notifications */}

                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/doctor/notifications"
                                )
                            }
                            className="rounded-lg border border-slate-200 p-4 text-left transition hover:border-blue-300 hover:bg-blue-50"
                        >

                            <p className="font-medium text-slate-800">
                                Notifications
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                View your latest notifications.
                            </p>

                        </button>

                    </div>

                </div>


                {/* Today's Appointments */}

                <div className="rounded-xl bg-white p-6 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <h2 className="text-xl font-semibold text-slate-800">
                                Today's Appointments
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Your appointments scheduled for today.
                            </p>

                        </div>


                        {todayAppointments.length > 0 && (

                            <button
                                type="button"
                                onClick={() =>
                                    navigate(
                                        "/doctor/appointments"
                                    )
                                }
                                className="text-sm font-medium text-blue-600 hover:text-blue-700"
                            >
                                View All
                            </button>

                        )}

                    </div>


                    {loading ? (

                        <div className="mt-5 rounded-lg bg-slate-50 p-6 text-center">

                            <p className="text-sm text-slate-500">
                                Loading today's appointments...
                            </p>

                        </div>

                    ) : todayAppointments.length === 0 ? (

                        <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-8 text-center">

                            <p className="text-slate-500">
                                No appointments scheduled for today.
                            </p>

                        </div>

                    ) : (

                        <div className="mt-5 space-y-3">

                            {todayAppointments.map(
                                (appointment) => (

                                    <div
                                        key={appointment.id}
                                        className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
                                    >

                                        <div>

                                            <p className="font-medium text-slate-800">

                                                {appointment.patient?.user?.name ||
                                                    "Patient"}

                                            </p>

                                            <p className="mt-1 text-sm text-slate-500">

                                                {appointment.patient?.user?.email ||
                                                    "No email available"}

                                            </p>

                                        </div>


                                        <div className="flex items-center gap-4">

                                            <span className="text-sm font-medium text-slate-700">

                                                {formatTime(
                                                    appointment.date
                                                )}

                                            </span>


                                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">

                                                {appointment.status}

                                            </span>

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>


                {/* Recent Activity */}

                <div className="rounded-xl bg-white p-6 shadow-sm">

                    <h2 className="text-xl font-semibold text-slate-800">
                        Recent Activity
                    </h2>

                    <div className="mt-4 rounded-lg border border-dashed border-slate-300 p-8 text-center">

                        <p className="text-slate-500">
                            Recent appointment activity will appear here.
                        </p>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

};


export default DoctorDashboard;