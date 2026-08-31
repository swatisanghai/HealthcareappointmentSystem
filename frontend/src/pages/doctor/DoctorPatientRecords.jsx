import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";


const DoctorPatientRecords = () => {

    const { token } = useAuth();
    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ========================================================
    // GET PATIENTS ASSOCIATED WITH THE LOGGED-IN DOCTOR
    // ========================================================

    const fetchPatients = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/medical-records/patients",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setPatients(response.data || []);

        } catch (error) {

            console.error(
                "Error fetching doctor patients:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load patients."
            );

        } finally {

            setLoading(false);

        }

    };


    // ========================================================
    // LOAD PATIENTS
    // ========================================================

    useEffect(() => {

        if (token) {

            fetchPatients();

        }

    }, [token]);


    // ========================================================
    // FILTER PATIENTS
    // ========================================================

    const filteredPatients = patients.filter((patient) => {

        const name =
            patient.user?.name ||
            patient.name ||
            "";

        const email =
            patient.user?.email ||
            patient.email ||
            "";

        const search = searchTerm
            .toLowerCase()
            .trim();

        return (
            name.toLowerCase().includes(search) ||
            email.toLowerCase().includes(search)
        );

    });


    return (

        <DashboardLayout>

            <div className="mx-auto max-w-6xl space-y-6">


                {/* ================================================= */}
                {/* HEADER */}
                {/* ================================================= */}

                <div>

                    <button
                        type="button"
                        onClick={() => navigate("/doctor")}
                        className="mb-5 rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
                    >
                        ← Back to Doctor Dashboard
                    </button>

                    <h1 className="text-3xl font-bold text-slate-800">

                        Patient Records

                    </h1>

                    <p className="mt-1 text-slate-500">

                        View patients associated with your appointments.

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
                {/* SEARCH */}
                {/* ================================================= */}

                {!loading && patients.length > 0 && (

                    <div className="rounded-xl bg-white p-5 shadow-sm">

                        <label
                            htmlFor="patient-search"
                            className="block text-sm font-medium text-slate-700"
                        >

                            Search Patients

                        </label>


                        <div className="relative mt-2">

                            <input
                                id="patient-search"
                                type="text"
                                value={searchTerm}
                                onChange={(event) =>
                                    setSearchTerm(
                                        event.target.value
                                    )
                                }
                                placeholder="Search by patient name or email..."
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 pl-10 text-sm outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />


                            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">

                                🔍

                            </span>

                        </div>

                    </div>

                )}


                {/* ================================================= */}
                {/* LOADING */}
                {/* ================================================= */}

                {loading ? (

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">

                            Loading patients...

                        </p>

                    </div>

                ) : patients.length === 0 ? (

                    /* ================================================= */
                    /* NO PATIENTS */
                    /* ================================================= */

                    <div className="rounded-xl bg-white p-10 text-center shadow-sm">

                        <div className="text-4xl">

                            👤

                        </div>


                        <h2 className="mt-4 text-lg font-semibold text-slate-800">

                            No patients found

                        </h2>


                        <p className="mt-2 text-sm text-slate-500">

                            Patients associated with your appointments will appear here.

                        </p>

                    </div>

                ) : filteredPatients.length === 0 ? (

                    /* ================================================= */
                    /* NO SEARCH RESULTS */
                    /* ================================================= */

                    <div className="rounded-xl bg-white p-10 text-center shadow-sm">

                        <div className="text-4xl">

                            🔍

                        </div>


                        <h2 className="mt-4 text-lg font-semibold text-slate-800">

                            No matching patients found

                        </h2>


                        <p className="mt-2 text-sm text-slate-500">

                            Try searching with a different patient name or email.

                        </p>

                    </div>

                ) : (

                    /* ================================================= */
                    /* PATIENTS */
                    /* ================================================= */

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                        {filteredPatients.map((patient) => (

                            <div
                                key={patient.id}
                                className="rounded-xl bg-white p-6 shadow-sm"
                            >


                                {/* Patient */}

                                <div className="flex items-start gap-4">

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xl">

                                        👤

                                    </div>


                                    <div className="min-w-0">

                                        <h2 className="truncate text-lg font-semibold text-slate-800">

                                            {patient.user?.name ||
                                                patient.name ||
                                                "Patient"}

                                        </h2>


                                        <p className="mt-1 truncate text-sm text-slate-500">

                                            {patient.user?.email ||
                                                patient.email ||
                                                "No email available"}

                                        </p>

                                    </div>

                                </div>


                                {/* Patient ID */}

                                <div className="mt-5 border-t border-slate-100 pt-4">

                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                        Patient ID

                                    </p>


                                    <p className="mt-1 text-sm font-medium text-slate-700">

                                        #{patient.id}

                                    </p>

                                </div>


                                {/* View records */}

                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate(
                                            `/doctor/patient-records/${patient.id}`
                                        )
                                    }
                                    className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
                                >

                                    View Medical Records

                                </button>


                            </div>

                        ))}

                    </div>

                )}

            </div>

        </DashboardLayout>

    );

};


export default DoctorPatientRecords;