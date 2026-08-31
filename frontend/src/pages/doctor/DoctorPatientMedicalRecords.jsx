import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";


const DoctorPatientMedicalRecords = () => {

    const { patientId } = useParams();

    const { token } = useAuth();

    const navigate = useNavigate();


    const [records, setRecords] = useState([]);

    const [patient, setPatient] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");



    // ========================================================
    // FETCH SELECTED PATIENT'S MEDICAL RECORDS
    // ========================================================

    const fetchPatientRecords = async () => {

        try {

            setLoading(true);

            setError("");


            const response = await api.get(
                `/medical-records/patient/${patientId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setRecords(response.data || []);


            // Get patient information from the first record
            // if records are available.

            if (
                response.data &&
                response.data.length > 0
            ) {

                setPatient(
                    response.data[0].patient
                );

            }


        } catch (error) {

            console.error(
                "Error fetching patient medical records:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Unable to load this patient's medical records."
            );


        } finally {

            setLoading(false);

        }

    };



    // ========================================================
    // LOAD RECORDS
    // ========================================================

    useEffect(() => {

        if (token && patientId) {

            fetchPatientRecords();

        }

    }, [token, patientId]);



    // ========================================================
    // FORMAT DATE
    // ========================================================

    const formatDate = (date) => {

        return new Date(date).toLocaleString(
            "en-US",
            {
                dateStyle: "medium",
                timeStyle: "short"
            }
        );

    };



    // ========================================================
    // LOADING
    // ========================================================

    if (loading) {

        return (

            <DashboardLayout>

                <div className="mx-auto max-w-6xl">

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">

                            Loading patient medical records...

                        </p>

                    </div>

                </div>

            </DashboardLayout>

        );

    }



    return (

        <DashboardLayout>

            <div className="mx-auto max-w-6xl space-y-6">


                {/* ================================================= */}
                {/* BACK BUTTON */}
                {/* ================================================= */}

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            "/doctor/patient-records"
                        )
                    }
                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >

                    ← Back to Patient Records

                </button>



                {/* ================================================= */}
                {/* HEADER */}
                {/* ================================================= */}

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">

                        Patient Medical Records

                    </h1>


                    <p className="mt-1 text-slate-500">

                        View medical history and records for this patient.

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
                {/* PATIENT INFORMATION */}
                {/* ================================================= */}

                {patient && (

                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="flex items-start gap-4">


                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-100 text-2xl">

                                👤

                            </div>


                            <div>

                                <h2 className="text-xl font-semibold text-slate-800">

                                    {patient.user?.name ||
                                        patient.name ||
                                        "Patient"}

                                </h2>


                                {patient.user?.email && (

                                    <p className="mt-1 text-sm text-slate-500">

                                        {patient.user.email}

                                    </p>

                                )}


                                <p className="mt-1 text-sm text-slate-500">

                                    Patient ID: #{patient.id}

                                </p>

                            </div>

                        </div>

                    </div>

                )}



                {/* ================================================= */}
                {/* NO RECORDS */}
                {/* ================================================= */}

                {records.length === 0 && !error && (

                    <div className="rounded-xl bg-white p-10 text-center shadow-sm">

                        <div className="text-4xl">

                            📋

                        </div>


                        <h2 className="mt-4 text-lg font-semibold text-slate-800">

                            No medical records found

                        </h2>


                        <p className="mt-2 text-sm text-slate-500">

                            This patient does not have any medical records yet.

                        </p>

                    </div>

                )}



                {/* ================================================= */}
                {/* MEDICAL RECORDS */}
                {/* ================================================= */}

                {records.length > 0 && (

                    <div className="space-y-5">


                        {records.map((record) => (

                            <div
                                key={record.id}
                                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                            >


                                {/* ================================================= */}
                                {/* RECORD HEADER */}
                                {/* ================================================= */}

                                <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between">


                                    <div>

                                        <h2 className="text-lg font-semibold text-slate-800">

                                            Medical Record #{record.id}

                                        </h2>


                                        <p className="mt-1 text-sm text-slate-500">

                                            Created:{" "}

                                            {formatDate(
                                                record.createdAt
                                            )}

                                        </p>

                                    </div>


                                    <div className="flex items-center gap-3">

                                        {record.appointment && (

                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">

                                                {record.appointment.status}

                                            </span>

                                        )}


                                        {/* VIEW / EDIT BUTTON */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                navigate(
                                                    `/doctor/appointments/${record.appointment.id}/medical-record`
                                                )
                                            }
                                            className="rounded-lg border border-blue-300 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                                        >
                                            View / Edit
                                        </button>

                                    </div>

                                </div>



                                {/* ================================================= */}
                                {/* DIAGNOSIS */}
                                {/* ================================================= */}

                                <div className="mt-5">

                                    <h3 className="text-sm font-semibold text-slate-600">

                                        Diagnosis

                                    </h3>


                                    <p className="mt-1 text-slate-800">

                                        {record.diagnosis}

                                    </p>

                                </div>



                                {/* ================================================= */}
                                {/* NOTES */}
                                {/* ================================================= */}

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



                                {/* ================================================= */}
                                {/* PRESCRIPTION */}
                                {/* ================================================= */}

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



                                {/* ================================================= */}
                                {/* APPOINTMENT */}
                                {/* ================================================= */}

                                {record.appointment && (

                                    <div className="mt-5 rounded-lg bg-slate-50 p-4">

                                        <h3 className="text-sm font-semibold text-slate-600">

                                            Appointment

                                        </h3>


                                        <p className="mt-1 text-sm text-slate-700">

                                            {formatDate(
                                                record.appointment.date
                                            )}

                                        </p>


                                        {record.appointment.notes && (

                                            <p className="mt-2 text-sm text-slate-500">

                                                {record.appointment.notes}

                                            </p>

                                        )}

                                    </div>

                                )}



                                {/* ================================================= */}
                                {/* DOCTOR */}
                                {/* ================================================= */}

                                {record.doctor?.user && (

                                    <div className="mt-4">

                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                                            Doctor

                                        </p>


                                        <p className="mt-1 text-sm font-medium text-slate-700">

                                            {record.doctor.user.name}

                                        </p>

                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </DashboardLayout>

    );

};


export default DoctorPatientMedicalRecords;