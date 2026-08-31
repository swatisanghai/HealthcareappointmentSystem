import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";



const DoctorNotifications = () => {

    const { token } = useAuth();

    const navigate = useNavigate();

    const [notifications, setNotifications] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");


    // Get doctor's notifications
    const fetchNotifications = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/notifications",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setNotifications(response.data);

        } catch (error) {

            console.error(
                "Error fetching doctor notifications:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load notifications."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        if (token) {
            fetchNotifications();
        }

    }, [token]);


    // Mark one notification as read
    const handleMarkAsRead = async (notificationId) => {

        try {

            setError("");
            setMessage("");

            const response = await api.put(
                `/notifications/${notificationId}/read`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setMessage(
                response.data?.message ||
                "Notification marked as read."
            );


            // Update notification locally
            setNotifications((currentNotifications) =>
                currentNotifications.map(
                    (notification) =>
                        notification.id === notificationId
                            ? {
                                ...notification,
                                isRead: true
                            }
                            : notification
                )
            );

        } catch (error) {

            console.error(
                "Error marking notification as read:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to update notification."
            );

        }

    };


    // Mark all notifications as read
    const handleMarkAllAsRead = async () => {

        try {

            setError("");
            setMessage("");

            const response = await api.put(
                "/notifications/read-all",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setMessage(
                response.data?.message ||
                "All notifications marked as read."
            );


            // Update local state
            setNotifications((currentNotifications) =>
                currentNotifications.map(
                    (notification) => ({
                        ...notification,
                        isRead: true
                    })
                )
            );

        } catch (error) {

            console.error(
                "Error marking all notifications as read:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to update notifications."
            );

        }

    };


    // Format notification date
    const formatDate = (date) => {

        return new Date(date).toLocaleString(
            "en-US",
            {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit"
            }
        );

    };


    const unreadCount = notifications.filter(
        (notification) =>
            !notification.isRead
    ).length;


    return (

        

            <div className="mx-auto max-w-5xl space-y-6">

                {/* Header */}

                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    <div>

                        <button
                            type="button"
                            onClick={() => navigate("/doctor")}
                            className="mb-5 rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
                        >
                            ← Back to Doctor Dashboard
                        </button>

                        <h1 className="text-3xl font-bold text-slate-800">
                            Notifications
                        </h1>

                        <p className="mt-1 text-slate-500">
                            Stay updated with your appointment activity.
                        </p>

                    </div>


                    {unreadCount > 0 && (

                        <button
                            type="button"
                            onClick={handleMarkAllAsRead}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Mark All as Read
                        </button>

                    )}

                </div>


                {/* Success message */}

                {message && (

                    <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">

                        {message}

                    </div>

                )}


                {/* Error message */}

                {error && (

                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                        {error}

                    </div>

                )}


                {/* Unread count */}

                {!loading && notifications.length > 0 && (

                    <div className="text-sm text-slate-500">

                        {unreadCount === 0
                            ? "You have no unread notifications."
                            : `You have ${unreadCount} unread notification${
                                unreadCount > 1
                                    ? "s"
                                    : ""
                            }.`
                        }

                    </div>

                )}


                {/* Loading */}

                {loading ? (

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">
                            Loading notifications...
                        </p>

                    </div>

                ) : notifications.length === 0 ? (

                    <div className="rounded-xl bg-white p-10 text-center shadow-sm">

                        <div className="text-4xl">
                            🔔
                        </div>

                        <h2 className="mt-4 text-lg font-semibold text-slate-800">
                            No notifications
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            You currently have no notifications.
                        </p>

                    </div>

                ) : (

                    <div className="space-y-3">

                        {notifications.map((notification) => (

                            <div
                                key={notification.id}
                                className={`rounded-xl border p-5 shadow-sm transition ${
                                    notification.isRead
                                        ? "border-slate-200 bg-white"
                                        : "border-blue-200 bg-blue-50"
                                }`}
                            >

                                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">

                                    <div className="flex gap-4">

                                        {/* Notification icon */}

                                        <div
                                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                                                notification.isRead
                                                    ? "bg-slate-100"
                                                    : "bg-blue-100"
                                            }`}
                                        >

                                            <span>
                                                🔔
                                            </span>

                                        </div>


                                        {/* Notification content */}

                                        <div>

                                            <h2
                                                className={`text-sm font-semibold ${
                                                    notification.isRead
                                                        ? "text-slate-700"
                                                        : "text-slate-900"
                                                }`}
                                            >
                                                {notification.title ||
                                                    "Notification"}
                                            </h2>


                                            <p className="mt-1 text-sm leading-6 text-slate-600">

                                                {notification.message}

                                            </p>


                                            <p className="mt-2 text-xs text-slate-400">

                                                {formatDate(
                                                    notification.createdAt
                                                )}

                                            </p>

                                        </div>

                                    </div>


                                    {/* Read status */}

                                    {!notification.isRead && (

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleMarkAsRead(
                                                    notification.id
                                                )
                                            }
                                            className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50"
                                        >
                                            Mark as Read
                                        </button>

                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        

    );

};


export default DoctorNotifications;