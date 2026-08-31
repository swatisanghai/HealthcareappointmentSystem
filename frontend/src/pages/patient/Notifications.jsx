import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";


const Notifications = () => {

    const { token } = useAuth();
    const navigate = useNavigate();

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // Fetch notifications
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
                "Error fetching notifications:",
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
    const markAsRead = async (notificationId) => {

        try {

            await api.put(
                `/notifications/${notificationId}/read`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchNotifications();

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
    const markAllAsRead = async () => {

        try {

            await api.put(
                "/notifications/read-all",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchNotifications();

        } catch (error) {

            console.error(
                "Error marking notifications as read:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to update notifications."
            );

        }

    };


    const formatDate = (date) => {

        return new Date(date).toLocaleString(
            "en-US",
            {
                dateStyle: "medium",
                timeStyle: "short"
            }
        );

    };


    if (loading) {

        return (

            <div className="flex items-center justify-center py-12">

                <p className="text-gray-500">
                    Loading notifications...
                </p>

            </div>

        );

    }


    return (

        <div className="space-y-6">

            {/* Header */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>

                    <button
                        type="button"
                        onClick={() => navigate("/patient")}
                        className="mb-5 rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
                    >
                        ← Back to Patient Dashboard
                    </button>

                    <h1 className="text-2xl font-bold text-slate-800">
                        Notifications
                    </h1>

                    <p className="mt-1 text-slate-500">
                        Stay updated about your appointments.
                    </p>

                </div>


                {notifications.some(
                    (notification) =>
                        !notification.isRead
                ) && (

                    <button
                        type="button"
                        onClick={markAllAsRead}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Mark All as Read
                    </button>

                )}

            </div>


            {/* Error */}

            {error && (

                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                    {error}

                </div>

            )}


            {/* Empty state */}

            {notifications.length === 0 && !error && (

                <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                    <h2 className="text-lg font-semibold text-slate-700">
                        No notifications
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        You don't have any notifications yet.
                    </p>

                </div>

            )}


            {/* Notifications */}

            {notifications.length > 0 && (

                <div className="space-y-3">

                    {notifications.map((notification) => (

                        <div
                            key={notification.id}
                            className={`rounded-xl border p-5 shadow-sm ${
                                notification.isRead
                                    ? "border-slate-200 bg-white"
                                    : "border-blue-200 bg-blue-50"
                            }`}
                        >

                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                                <div className="flex-1">

                                    <div className="flex items-center gap-2">

                                        {!notification.isRead && (

                                            <span className="h-2.5 w-2.5 rounded-full bg-blue-600">
                                            </span>

                                        )}

                                        <p className="font-medium text-slate-800">
                                            {notification.message}
                                        </p>

                                    </div>


                                    <p className="mt-2 text-xs text-slate-500">
                                        {formatDate(
                                            notification.createdAt
                                        )}
                                    </p>


                                    <span className="mt-2 inline-block rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                        {notification.type}
                                    </span>

                                </div>


                                {!notification.isRead && (

                                    <button
                                        type="button"
                                        onClick={() =>
                                            markAsRead(
                                                notification.id
                                            )
                                        }
                                        className="rounded-lg border border-blue-600 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-600 hover:text-white"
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


export default Notifications;
