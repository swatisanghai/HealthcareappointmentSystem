import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";
import { useSearchParams } from "react-router-dom";


const AdminUsers = () => {

    const { token } = useAuth();
    const navigate = useNavigate();

    const [searchParams] = useSearchParams();

    const [users, setUsers] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState(
        searchParams.get("role") || "ALL"
    );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


        // FETCH ALL USERS
    
    const fetchUsers = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/admin/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(response.data || []);

        } catch (error) {

            console.error(
                "Error fetching users:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load users."
            );

        } finally {

            setLoading(false);

        }

    };


        // LOAD USERS
    
    useEffect(() => {

        if (token) {
            fetchUsers();
        }

    }, [token]);


        // FORMAT DATE
    
    const formatDate = (date) => {

        return new Date(date).toLocaleDateString(
            "en-US",
            {
                year: "numeric",
                month: "short",
                day: "numeric"
            }
        );

    };


        // FILTER USERS
    
    const filteredUsers = users.filter((user) => {

        const search = searchTerm
            .trim()
            .toLowerCase();

        const matchesSearch =
            !search ||
            user.name?.toLowerCase().includes(search) ||
            user.email?.toLowerCase().includes(search);

        const matchesRole =
            roleFilter === "ALL" ||
            user.role === roleFilter;

        return (
            matchesSearch &&
            matchesRole
        );

    });


        // LOADING
    
    if (loading) {

        return (

            <DashboardLayout>

                <div className="mx-auto max-w-7xl">

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">
                            Loading users...
                        </p>

                    </div>

                </div>

            </DashboardLayout>

        );

    }


        // PAGE
    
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
                        className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        ← Back to Admin Dashboard
                    </button>


                    <h1 className="text-3xl font-bold text-slate-800">

                        Manage Users

                    </h1>


                    <p className="mt-1 text-slate-500">

                        View all users registered in the healthcare system.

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
                {/* USERS CARD */}
                {/* ================================================= */}

                <div className="rounded-xl bg-white shadow-sm">


                    {/* HEADER */}

                    <div className="border-b border-slate-200 px-6 py-5">

                        <h2 className="text-xl font-semibold text-slate-800">

                            Registered Users

                        </h2>


                        <p className="mt-1 text-sm text-slate-500">

                            Search and filter users by name, email or role.

                        </p>

                    </div>


                    {/* ================================================= */}
                    {/* SEARCH / FILTER */}
                    {/* ================================================= */}

                    <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">

                        <div className="flex flex-col gap-3 md:flex-row">


                            {/* SEARCH */}

                            <div className="flex-1">

                                <label
                                    htmlFor="user-search"
                                    className="sr-only"
                                >
                                    Search users
                                </label>


                                <input
                                    id="user-search"
                                    type="text"
                                    value={searchTerm}
                                    onChange={(event) =>
                                        setSearchTerm(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Search by name or email..."
                                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                            </div>


                            {/* ROLE */}

                            <div className="md:w-52">

                                <label
                                    htmlFor="role-filter"
                                    className="sr-only"
                                >
                                    Filter by role
                                </label>


                                <select
                                    id="role-filter"
                                    value={roleFilter}
                                    onChange={(event) =>
                                        setRoleFilter(
                                            event.target.value
                                        )
                                    }
                                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                >

                                    <option value="ALL">
                                        All Roles
                                    </option>

                                    <option value="PATIENT">
                                        Patients
                                    </option>

                                    <option value="DOCTOR">
                                        Doctors
                                    </option>

                                    <option value="ADMIN">
                                        Administrators
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* RESULT COUNT */}

                        <p className="mt-3 text-sm text-slate-500">

                            Showing{" "}

                            <span className="font-medium text-slate-700">
                                {filteredUsers.length}
                            </span>{" "}

                            of{" "}

                            <span className="font-medium text-slate-700">
                                {users.length}
                            </span>{" "}

                            users

                        </p>

                    </div>


                    {/* ================================================= */}
                    {/* NO USERS */}
                    {/* ================================================= */}

                    {users.length === 0 ? (

                        <div className="p-10 text-center">

                            <div className="text-4xl">
                                👥
                            </div>


                            <h3 className="mt-4 text-lg font-semibold text-slate-800">

                                No users found

                            </h3>


                            <p className="mt-2 text-sm text-slate-500">

                                There are currently no registered users.

                            </p>

                        </div>

                    ) : filteredUsers.length === 0 ? (

                        <div className="p-10 text-center">

                            <div className="text-4xl">
                                🔎
                            </div>


                            <h3 className="mt-4 text-lg font-semibold text-slate-800">

                                No matching users

                            </h3>


                            <p className="mt-2 text-sm text-slate-500">

                                Try changing your search or role filter.

                            </p>


                            <button
                                type="button"
                                onClick={() => {

                                    setSearchTerm("");
                                    setRoleFilter("ALL");

                                }}
                                className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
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
                                            Name
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Email
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Role
                                        </th>

                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Created
                                        </th>
                                        
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            Action
                                        </th>

                                    </tr>

                                </thead>


                                <tbody className="divide-y divide-slate-200 bg-white">

                                    {filteredUsers.map((user) => (

                                        <tr
                                            key={user.id}
                                            className="hover:bg-slate-50"
                                        >

                                            {/* ID */}

                                            <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-700">

                                                #{user.id}

                                            </td>


                                            {/* NAME */}

                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-800">

                                                {user.name}

                                            </td>


                                            {/* EMAIL */}

                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">

                                                {user.email}

                                            </td>


                                            {/* ROLE */}

                                            <td className="whitespace-nowrap px-6 py-4">

                                                <span
                                                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                                                        user.role === "ADMIN"
                                                            ? "bg-orange-100 text-orange-700"
                                                            : user.role === "DOCTOR"
                                                                ? "bg-purple-100 text-purple-700"
                                                                : "bg-green-100 text-green-700"
                                                    }`}
                                                >

                                                    {user.role}

                                                </span>

                                            </td>


                                            {/* CREATED */}

                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">

                                                {formatDate(
                                                    user.createdAt
                                                )}

                                            </td>
                                            {/* ACTION */}

                                            <td className="whitespace-nowrap px-6 py-4">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        navigate(
                                                            `/admin/users/${user.id}`
                                                        )
                                                    }
                                                    className="rounded-lg border border-blue-300 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                                                >

                                                    View

                                                </button>

                                            </td>


                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </DashboardLayout>

    );

};


export default AdminUsers;