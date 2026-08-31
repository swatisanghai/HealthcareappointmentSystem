import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";


const AdminUserDetails = () => {

    const { id } = useParams();

    const { token } = useAuth();

    const navigate = useNavigate();


    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    
    // FETCH USER
    

    const fetchUser = async () => {

        try {

            setLoading(true);

            setError("");


            const response = await api.get(
                `/admin/users/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setUser(response.data);


        } catch (error) {

            console.error(
                "Error fetching user details:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Unable to load user details."
            );


        } finally {

            setLoading(false);

        }

    };


    
    // LOAD USER
    

    useEffect(() => {

        if (token && id) {

            fetchUser();

        }

    }, [token, id]);


    
    // FORMAT DATE
    

    const formatDate = (date) => {

        if (!date) {
            return "Not available";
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


    
    // LOADING
    

    if (loading) {

        return (

            <DashboardLayout>

                <div className="mx-auto max-w-4xl">

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">

                            Loading user details...

                        </p>

                    </div>

                </div>

            </DashboardLayout>

        );

    }


    
    // PAGE
    

    return (

        <DashboardLayout>

            <div className="mx-auto max-w-4xl space-y-6">


                {/* ================================================= */}
                {/* BACK */}
                {/* ================================================= */}

                <button
                    type="button"
                    onClick={() =>
                        navigate("/admin/users")
                    }
                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >

                    ← Back to Users

                </button>


                {/* ================================================= */}
                {/* ERROR */}
                {/* ================================================= */}

                {error && (

                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                        {error}

                    </div>

                )}


                {/* ================================================= */}
                {/* USER NOT FOUND */}
                {/* ================================================= */}

                {!user && !error && (

                    <div className="rounded-xl bg-white p-10 text-center shadow-sm">

                        <div className="text-4xl">
                            👤
                        </div>


                        <h2 className="mt-4 text-lg font-semibold text-slate-800">

                            User not found

                        </h2>

                    </div>

                )}


                {/* ================================================= */}
                {/* USER DETAILS */}
                {/* ================================================= */}

                {user && (

                    <>

                        {/* HEADER */}

                        <div>

                            <h1 className="text-3xl font-bold text-slate-800">

                                User Details

                            </h1>


                            <p className="mt-1 text-slate-500">

                                View information about this registered user.

                            </p>

                        </div>


                        {/* PROFILE CARD */}

                        <div className="rounded-xl bg-white p-6 shadow-sm">


                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">


                                {/* AVATAR */}

                                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-blue-100 text-3xl">

                                    👤

                                </div>


                                {/* BASIC INFO */}

                                <div className="flex-1">

                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                                        <div>

                                            <h2 className="text-2xl font-semibold text-slate-800">

                                                {user.name}

                                            </h2>


                                            <p className="mt-1 text-sm text-slate-500">

                                                {user.email}

                                            </p>

                                        </div>


                                        {/* ROLE */}

                                        <span
                                            className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium ${
                                                user.role === "ADMIN"
                                                    ? "bg-orange-100 text-orange-700"
                                                    : user.role === "DOCTOR"
                                                        ? "bg-purple-100 text-purple-700"
                                                        : "bg-green-100 text-green-700"
                                            }`}
                                        >

                                            {user.role}

                                        </span>

                                    </div>

                                </div>

                            </div>


                            {/* BASIC DETAILS */}

                            <div className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">


                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        User ID

                                    </p>


                                    <p className="mt-1 text-sm font-medium text-slate-700">

                                        #{user.id}

                                    </p>

                                </div>


                                <div>

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Account Created

                                    </p>


                                    <p className="mt-1 text-sm font-medium text-slate-700">

                                        {formatDate(user.createdAt)}

                                    </p>

                                </div>


                            </div>

                        </div>


                        {/* ================================================= */}
                        {/* DOCTOR INFORMATION */}
                        {/* ================================================= */}

                        {user.role === "DOCTOR" && user.doctor && (

                            <div className="rounded-xl bg-white p-6 shadow-sm">

                                <h2 className="text-xl font-semibold text-slate-800">

                                    Doctor Information

                                </h2>


                                <div className="mt-5 grid gap-5 sm:grid-cols-2">


                                    <div>

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                            Doctor ID

                                        </p>


                                        <p className="mt-1 text-sm font-medium text-slate-700">

                                            #{user.doctor.id}

                                        </p>

                                    </div>


                                    <div>

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                            Specialization

                                        </p>


                                        <p className="mt-1 text-sm font-medium text-slate-700">

                                            {user.doctor.specialization ||
                                                "Not specified"}

                                        </p>

                                    </div>


                                </div>

                            </div>

                        )}


                        {/* ================================================= */}
                        {/* PATIENT INFORMATION */}
                        {/* ================================================= */}

                        {user.role === "PATIENT" && user.patient && (

                            <div className="rounded-xl bg-white p-6 shadow-sm">

                                <h2 className="text-xl font-semibold text-slate-800">

                                    Patient Information

                                </h2>


                                <div className="mt-5 grid gap-5 sm:grid-cols-3">


                                    <div>

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                            Patient ID

                                        </p>


                                        <p className="mt-1 text-sm font-medium text-slate-700">

                                            #{user.patient.id}

                                        </p>

                                    </div>


                                    <div>

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                            Date of Birth

                                        </p>


                                        <p className="mt-1 text-sm font-medium text-slate-700">

                                            {user.patient.dateOfBirth ||
                                                "Not provided"}

                                        </p>

                                    </div>


                                    <div>

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                            Phone

                                        </p>


                                        <p className="mt-1 text-sm font-medium text-slate-700">

                                            {user.patient.phone ||
                                                "Not provided"}

                                        </p>

                                    </div>


                                </div>

                            </div>

                        )}


                        {/* ================================================= */}
                        {/* ADMIN INFORMATION */}
                        {/* ================================================= */}

                        {user.role === "ADMIN" && (

                            <div className="rounded-xl bg-white p-6 shadow-sm">

                                <h2 className="text-xl font-semibold text-slate-800">

                                    Administrator Information

                                </h2>


                                <p className="mt-2 text-sm text-slate-500">

                                    This account has administrator access to the healthcare system.

                                </p>

                            </div>

                        )}


                    </>

                )}

            </div>

        </DashboardLayout>

    );

};


export default AdminUserDetails;