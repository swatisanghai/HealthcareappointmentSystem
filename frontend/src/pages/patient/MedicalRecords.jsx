import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";


const MedicalRecords = () => {

    const { token } = useAuth();
    const navigate = useNavigate();

    const [medicalRecords, setMedicalRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // Fetch patient's medical records
    const fetchMedicalRecords = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/medical-records/my",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMedicalRecords(response.data);

        } catch (error) {

            console.error(
                "Error fetching medical records:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load medical records."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        if (token) {
            fetchMedicalRecords();
        }

    }, [token]);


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

                <p className="text-slate-500">
                    Loading medical records...
                </p>

            </div>

        );

    }


    return (

        <div className="space-y-6">

            {/* Header */}

            <div>

                    <button
                        type="button"
                        onClick={() => navigate("/patient")}
                        className="mb-5 rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
                    >
                        ← Back to Patient Dashboard
                    </button>

                <h1 className="text-2xl font-bold text-slate-800">
                    Medical Records
                </h1>

                <p className="mt-1 text-slate-500">
                    View your medical history and prescriptions.
                </p>

            </div>


            {/* Error */}

            {error && (

                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                    {error}

                </div>

            )}


            {/* Empty state */}

            {medicalRecords.length === 0 && !error && (

                <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                    <h2 className="text-lg font-semibold text-slate-700">
                        No medical records
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        You don't have any medical records yet.
                    </p>

                </div>

            )}


            {/* Medical records */}

            {medicalRecords.length > 0 && (

                <div className="space-y-5">

                    {medicalRecords.map((record) => (

                        <div
                            key={record.id}
                            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                        >

                            {/* Record header */}

                            <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between">

                                <div>

                                    <h2 className="text-lg font-semibold text-slate-800">
                                        Medical Record #{record.id}
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Created: {formatDate(record.createdAt)}
                                    </p>

                                </div>


                                {record.appointment && (

                                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                                        {record.appointment.status}
                                    </span>

                                )}

                            </div>


                            {/* Diagnosis */}

                            <div className="mt-5">

                                <h3 className="text-sm font-semibold text-slate-600">
                                    Diagnosis
                                </h3>

                                <p className="mt-1 text-slate-800">
                                    {record.diagnosis}
                                </p>

                            </div>


                            {/* Notes */}

                            {record.notes && (

                                <div className="mt-5">

                                    <h3 className="text-sm font-semibold text-slate-600">
                                        Notes
                                    </h3>

                                    <p className="mt-1 text-slate-700">
                                        {record.notes}
                                    </p>

                                </div>

                            )}


                            {/* Prescription */}

                            {record.prescription && (

                                <div className="mt-5">

                                    <h3 className="text-sm font-semibold text-slate-600">
                                        Prescription
                                    </h3>

                                    <p className="mt-1 text-slate-700">
                                        {record.prescription}
                                    </p>

                                </div>

                            )}


                            {/* Doctor */}

                            {record.doctor && (

                                <div className="mt-5 rounded-lg bg-slate-50 p-4">

                                    <h3 className="text-sm font-semibold text-slate-600">
                                        Doctor
                                    </h3>

                                    <p className="mt-1 font-medium text-slate-800">
                                        {record.doctor.user?.name}
                                    </p>

                                    {record.doctor.user?.email && (

                                        <p className="text-sm text-slate-500">
                                            {record.doctor.user.email}
                                        </p>

                                    )}

                                </div>

                            )}


                            {/* Appointment */}

                            {record.appointment && (

                                <div className="mt-4">

                                    <h3 className="text-sm font-semibold text-slate-600">
                                        Appointment
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-700">
                                        {formatDate(record.appointment.date)}
                                    </p>

                                </div>

                            )}

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};


export default MedicalRecords;

