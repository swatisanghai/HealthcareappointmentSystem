import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";
import { useNavigate } from "react-router-dom";


const AdminDashboard = () => {

    const { token } = useAuth();


    const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0,
    pendingAppointments: 0,
    confirmedAppointments: 0,
    completedAppointments: 0,
    cancelledAppointments: 0
});


    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();


  
    // FETCH ADMIN DASHBOARD DATA
  

    const fetchDashboard = async () => {

        try {

            setLoading(true);
            setError("");


            const response = await api.get(
                "/admin/dashboard",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setDashboard(response.data);


        } catch (error) {

            console.error(
                "Error fetching admin dashboard:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Unable to load admin dashboard."
            );


        } finally {

            setLoading(false);

        }

    };


  
    // LOAD DASHBOARD
  

    useEffect(() => {

        if (token) {

            fetchDashboard();

        }

    }, [token]);


  
    // LOADING
  

    if (loading) {

        return (

            <DashboardLayout>

                <div className="mx-auto max-w-7xl">

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">

                            Loading admin dashboard...

                        </p>

                    </div>

                </div>

            </DashboardLayout>

        );

    }


  
    // DASHBOARD
  

    return (

        <DashboardLayout>

            <div className="mx-auto max-w-7xl space-y-6">


                {/* ================================================= */}
                {/* HEADER */}
                {/* ================================================= */}

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">

                        Admin Dashboard

                    </h1>


                    <p className="mt-1 text-slate-500">

                        Overview of users, doctors, patients and appointments.

                    </p>

                    {/* <div className="mt-6 flex flex-wrap gap-3">

                                                    <button
                                                        type="button"
                                                        onClick={() => navigate("/admin/users")}
                                                        className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
                                                    >
                                                        Manage Users
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => navigate("/admin/appointments")}
                                                        className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
                                                    >
                                                        Manage Appointments
                                                    </button>

                    </div> */}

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
                {/* SUMMARY CARDS */}
                {/* ================================================= */}

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">


                    {/* TOTAL USERS */}

<button
    type="button"
    onClick={() => navigate("/admin/users")}
    className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
>

    <div className="flex items-center justify-between">

        <div>

            <p className="text-sm font-medium text-slate-500">

                Total Users

            </p>


            <p className="mt-2 text-3xl font-bold text-slate-800">

                {dashboard.totalUsers}

            </p>

        </div>


        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl">

            👥

        </div>

    </div>

</button>


                   {/* TOTAL DOCTORS */}

<button
    type="button"
    onClick={() => navigate("/admin/users?role=DOCTOR")}
    className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
>

    <div className="flex items-center justify-between">

        <div>

            <p className="text-sm font-medium text-slate-500">

                Total Doctors

            </p>


            <p className="mt-2 text-3xl font-bold text-slate-800">

                {dashboard.totalDoctors}

            </p>

        </div>


        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-xl">

            👨‍⚕️

        </div>

    </div>

</button>


{/* TOTAL PATIENTS */}

<button
    type="button"
    onClick={() => navigate("/admin/users?role=PATIENT")}
    className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
>

    <div className="flex items-center justify-between">

        <div>

            <p className="text-sm font-medium text-slate-500">

                Total Patients

            </p>


            <p className="mt-2 text-3xl font-bold text-slate-800">

                {dashboard.totalPatients}

            </p>

        </div>


        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-xl">

            🧑‍🤝‍🧑

        </div>

    </div>

</button>


{/* TOTAL APPOINTMENTS */}

<button
    type="button"
    onClick={() => navigate("/admin/appointments")}
    className="w-full rounded-xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
>

    <div className="flex items-center justify-between">

        <div>

            <p className="text-sm font-medium text-slate-500">

                Total Appointments

            </p>


            <p className="mt-2 text-3xl font-bold text-slate-800">

                {dashboard.totalAppointments}

            </p>

        </div>


        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-xl">

            📅

        </div>

    </div>

</button>


</div>


                {/* ================================================= */}
                {/* QUICK OVERVIEW */}
                {/* ================================================= */}

                <div className="grid gap-6 lg:grid-cols-2">


                    {/* USER OVERVIEW */}

                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <h2 className="text-lg font-semibold text-slate-800">

                            User Overview

                        </h2>


                        <p className="mt-1 text-sm text-slate-500">

                            Current users registered in the system.

                        </p>


                        <div className="mt-6 space-y-4">


                            <div className="flex items-center justify-between border-b border-slate-100 pb-3">

                                <span className="text-sm text-slate-600">

                                    Doctors

                                </span>


                                <span className="font-semibold text-slate-800">

                                    {dashboard.totalDoctors}

                                </span>

                            </div>


                            <div className="flex items-center justify-between border-b border-slate-100 pb-3">

                                <span className="text-sm text-slate-600">

                                    Patients

                                </span>


                                <span className="font-semibold text-slate-800">

                                    {dashboard.totalPatients}

                                </span>

                            </div>


                            <div className="flex items-center justify-between">

                                <span className="text-sm text-slate-600">

                                    Other Users

                                </span>


                                <span className="font-semibold text-slate-800">

                                    {Math.max(
                                        dashboard.totalUsers -
                                        dashboard.totalDoctors -
                                        dashboard.totalPatients,
                                        0
                                    )}

                                </span>

                            </div>


                        </div>

                    </div>


                    {/* APPOINTMENT OVERVIEW */}

<div className="rounded-xl bg-white p-6 shadow-sm">

    <h2 className="text-lg font-semibold text-slate-800">

        Appointment Overview

    </h2>

    <p className="mt-1 text-sm text-slate-500">

        Current appointment status breakdown.

    </p>


    <div className="mt-6 space-y-4">


        {/* PENDING */}

        <div className="flex items-center justify-between border-b border-slate-100 pb-3">

            <span className="text-sm text-slate-600">

                Pending

            </span>

            <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">

                {dashboard.pendingAppointments}

            </span>

        </div>


        {/* CONFIRMED */}

        <div className="flex items-center justify-between border-b border-slate-100 pb-3">

            <span className="text-sm text-slate-600">

                Confirmed

            </span>

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">

                {dashboard.confirmedAppointments}

            </span>

        </div>


        {/* COMPLETED */}

        <div className="flex items-center justify-between border-b border-slate-100 pb-3">

            <span className="text-sm text-slate-600">

                Completed

            </span>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">

                {dashboard.completedAppointments}

            </span>

        </div>


        {/* CANCELLED */}

        <div className="flex items-center justify-between">

            <span className="text-sm text-slate-600">

                Cancelled

            </span>

            <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">

                {dashboard.cancelledAppointments}

            </span>

        </div>


    </div>

</div>


                </div>


            </div>

        </DashboardLayout>

    );

};


export default AdminDashboard;