import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";


const CreateMedicalRecord = () => {

    const { appointmentId } = useParams();

    const { token } = useAuth();

    const navigate = useNavigate();


    const [diagnosis, setDiagnosis] = useState("");
    const [notes, setNotes] = useState("");
    const [prescription, setPrescription] = useState("");

    const [recordId, setRecordId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    /*
        Load the appointment and check whether
        a medical record already exists.
    */

    const fetchMedicalRecord = async () => {

        try {

            setLoading(true);
            setError("");
            setSuccess("");


            const response = await api.get(
                `/appointments/${appointmentId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            const appointment = response.data;


            /*
                If the appointment already has
                a medical record, load it.
            */

            if (appointment.medicalRecord) {

                const record = appointment.medicalRecord;


                setRecordId(record.id);

                setDiagnosis(
                    record.diagnosis || ""
                );

                setNotes(
                    record.notes || ""
                );

                setPrescription(
                    record.prescription || ""
                );

            }


        } catch (error) {

            console.error(
                "Error loading medical record:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Unable to load medical record."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        if (token && appointmentId) {

            fetchMedicalRecord();

        }

    }, [token, appointmentId]);


    /*
        Create OR update medical record
    */

    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");
        setSuccess("");


        if (!diagnosis.trim()) {

            setError(
                "Diagnosis is required."
            );

            return;

        }


        try {

            setSaving(true);


            /*
                EDIT EXISTING RECORD
            */

            if (recordId) {

                await api.put(
                    `/medical-records/${recordId}`,
                    {
                        diagnosis:
                            diagnosis.trim(),

                        notes:
                            notes.trim() || null,

                        prescription:
                            prescription.trim() || null
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


                /*
                    Show success message after
                    updating an existing record.
                */

                setSuccess(
                    "Medical record updated successfully."
                );


            } else {


                /*
                    CREATE NEW RECORD
                */

                await api.post(
                    "/medical-records",
                    {
                        appointmentId:
                            Number(appointmentId),

                        diagnosis:
                            diagnosis.trim(),

                        notes:
                            notes.trim() || null,

                        prescription:
                            prescription.trim() || null
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


                /*
                    Show success message after
                    creating a new record.
                */

                setSuccess(
                    "Medical record created successfully."
                );

            }


            /*
                Give the user enough time to see
                the success message before returning
                to appointments.
            */

            setTimeout(() => {

                navigate(
                    "/doctor/appointments"
                );

            }, 1500);


        } catch (error) {

            console.error(
                "Error saving medical record:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Unable to save medical record."
            );

        } finally {

            setSaving(false);

        }

    };


    /*
        Loading state
    */

    if (loading) {

        return (

            <DashboardLayout>

                <div className="mx-auto max-w-3xl">

                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">

                        <p className="text-slate-500">

                            Loading medical record...

                        </p>

                    </div>

                </div>

            </DashboardLayout>

        );

    }


    return (

        <DashboardLayout>

            <div className="mx-auto max-w-3xl space-y-6">


                {/* Header */}

                <div>

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                "/doctor/appointments"
                            )
                        }
                        className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >

                        ← Back to Appointments

                    </button>


                    <h1 className="text-3xl font-bold text-slate-800">

                        {recordId
                            ? "Edit Medical Record"
                            : "Create Medical Record"}

                    </h1>


                    <p className="mt-1 text-slate-500">

                        {recordId
                            ? "Update the medical information for this appointment."
                            : "Add the medical information for this completed appointment."}

                    </p>

                </div>


                {/* Error */}

                {error && (

                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                        {error}

                    </div>

                )}


                {/* Success */}

                {success && (

                    <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">

                        ✓ {success}

                    </div>

                )}


                {/* Form */}

                <form
                    onSubmit={handleSubmit}
                    className="rounded-xl bg-white p-6 shadow-sm"
                >


                    {/* Appointment ID */}

                    <div className="mb-6 rounded-lg bg-slate-50 p-4">

                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">

                            Appointment ID

                        </p>


                        <p className="mt-1 font-medium text-slate-700">

                            #{appointmentId}

                        </p>

                    </div>


                    {/* Diagnosis */}

                    <div className="mb-5">

                        <label
                            htmlFor="diagnosis"
                            className="block text-sm font-medium text-slate-700"
                        >

                            Diagnosis

                        </label>


                        <textarea
                            id="diagnosis"
                            value={diagnosis}
                            onChange={(event) =>
                                setDiagnosis(
                                    event.target.value
                                )
                            }
                            rows={4}
                            placeholder="Enter diagnosis..."
                            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            disabled={saving}
                        />

                    </div>


                    {/* Notes */}

                    <div className="mb-5">

                        <label
                            htmlFor="notes"
                            className="block text-sm font-medium text-slate-700"
                        >

                            Notes

                        </label>


                        <textarea
                            id="notes"
                            value={notes}
                            onChange={(event) =>
                                setNotes(
                                    event.target.value
                                )
                            }
                            rows={4}
                            placeholder="Enter additional notes..."
                            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            disabled={saving}
                        />

                    </div>


                    {/* Prescription */}

                    <div className="mb-6">

                        <label
                            htmlFor="prescription"
                            className="block text-sm font-medium text-slate-700"
                        >

                            Prescription

                        </label>


                        <textarea
                            id="prescription"
                            value={prescription}
                            onChange={(event) =>
                                setPrescription(
                                    event.target.value
                                )
                            }
                            rows={4}
                            placeholder="Enter prescription details..."
                            className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            disabled={saving}
                        />

                    </div>


                    {/* Buttons */}

                    <div className="flex flex-wrap gap-3">

                        <button
                            type="submit"
                            disabled={saving || !!success}
                            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {saving
                                ? "Saving..."
                                : recordId
                                    ? "Update Medical Record"
                                    : "Create Medical Record"}

                        </button>


                        <button
                            type="button"
                            disabled={saving}
                            onClick={() =>
                                navigate(
                                    "/doctor/appointments"
                                )
                            }
                            className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        >

                            Cancel

                        </button>

                    </div>

                </form>

            </div>

        </DashboardLayout>

    );

};


export default CreateMedicalRecord;