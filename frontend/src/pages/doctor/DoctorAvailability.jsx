import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";


const DoctorAvailability = () => {

    const { token } = useAuth();

    const navigate = useNavigate();


    const [availability, setAvailability] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [day, setDay] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");


    const days = [
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
        "SUNDAY"
    ];


    // Get doctor's availability
    const fetchAvailability = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/availability",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAvailability(response.data);

        } catch (error) {

            console.error(
                "Error fetching availability:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load availability."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        if (token) {
            fetchAvailability();
        }

    }, [token]);


    // Reset form
    const resetForm = () => {

        setDay("");
        setStartTime("");
        setEndTime("");
        setEditingId(null);
        setShowForm(false);

    };


    // Open Add form
    const handleAdd = () => {

        setMessage("");
        setError("");

        setDay("");
        setStartTime("");
        setEndTime("");

        setEditingId(null);

        setShowForm(true);

    };


    // Open Edit form
    const handleEdit = (item) => {

        setMessage("");
        setError("");

        setDay(item.day);
        setStartTime(item.startTime);
        setEndTime(item.endTime);

        setEditingId(item.id);

        setShowForm(true);

    };


    // Save availability
    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");


        if (!day) {

            setError("Please select a day.");
            return;

        }


        if (!startTime) {

            setError("Please select a start time.");
            return;

        }


        if (!endTime) {

            setError("Please select an end time.");
            return;

        }


        if (startTime >= endTime) {

            setError(
                "End time must be later than start time."
            );

            return;

        }


        try {

            setSaving(true);


            if (editingId) {

                // Update existing availability

                const response = await api.put(
                    `/availability/${editingId}`,
                    {
                        startTime,
                        endTime
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


                setMessage(
                    response.data?.message ||
                    "Availability updated successfully."
                );

            } else {

                // Create new availability

                const response = await api.post(
                    "/availability",
                    {
                        day,
                        startTime,
                        endTime
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


                setMessage(
                    response.data?.message ||
                    "Availability created successfully."
                );

            }


            resetForm();

            await fetchAvailability();

        } catch (error) {

            console.error(
                "Error saving availability:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to save availability."
            );

        } finally {

            setSaving(false);

        }

    };


    // Delete availability
    const handleDelete = async (id) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this availability?"
            );


        if (!confirmed) {
            return;
        }


        try {

            setError("");
            setMessage("");

            await api.delete(
                `/availability/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );


            setMessage(
                "Availability deleted successfully."
            );


            await fetchAvailability();

        } catch (error) {

            console.error(
                "Error deleting availability:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to delete availability."
            );

        }

    };


    return (

        <DashboardLayout>

            <div className="mx-auto max-w-5xl space-y-6">

                {/* Header */}

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>

                        <button
                            type="button"
                            onClick={() => navigate("/doctor")}
                            className="mb-5 rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600"
                        >
                            ← Back to Doctor Dashboard
                        </button>


                        <h1 className="text-3xl font-bold text-slate-800">
                            My Availability
                        </h1>

                        <p className="mt-1 text-slate-500">
                            Manage the days and hours when patients can book appointments with you.
                        </p>

                    </div>


                    <button
                        type="button"
                        onClick={handleAdd}
                        className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
                    >
                        + Add Availability
                    </button>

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


                {/* Add / Edit Form */}

                {showForm && (

                    <div className="rounded-xl bg-white p-6 shadow-sm">

                        <h2 className="text-xl font-semibold text-slate-800">

                            {editingId
                                ? "Edit Availability"
                                : "Add Availability"
                            }

                        </h2>


                        <form
                            onSubmit={handleSubmit}
                            className="mt-5 space-y-5"
                        >

                            {/* Day */}

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Day
                                </label>

                                <select
                                    value={day}
                                    onChange={(e) =>
                                        setDay(e.target.value)
                                    }
                                    disabled={!!editingId}
                                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                                >

                                    <option value="">
                                        Select a day
                                    </option>

                                    {days.map((item) => (

                                        <option
                                            key={item}
                                            value={item}
                                        >
                                            {item}
                                        </option>

                                    ))}

                                </select>

                            </div>


                            {/* Start Time */}

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Start Time
                                </label>

                                <input
                                    type="time"
                                    value={startTime}
                                    onChange={(e) =>
                                        setStartTime(e.target.value)
                                    }
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                            </div>


                            {/* End Time */}

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    End Time
                                </label>

                                <input
                                    type="time"
                                    value={endTime}
                                    onChange={(e) =>
                                        setEndTime(e.target.value)
                                    }
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                            </div>


                            {/* Buttons */}

                            <div className="flex gap-3">

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >

                                    {saving
                                        ? "Saving..."
                                        : editingId
                                            ? "Update Availability"
                                            : "Save Availability"
                                    }

                                </button>


                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-lg border border-slate-300 px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>

                )}


                {/* Availability List */}

                <div className="rounded-xl bg-white shadow-sm">

                    <div className="border-b border-slate-200 px-6 py-4">

                        <h2 className="text-xl font-semibold text-slate-800">
                            Current Availability
                        </h2>

                    </div>


                    {loading ? (

                        <div className="p-8 text-center text-slate-500">

                            Loading availability...

                        </div>

                    ) : availability.length === 0 ? (

                        <div className="p-8 text-center">

                            <p className="text-slate-500">
                                You have not configured any availability yet.
                            </p>

                            <button
                                type="button"
                                onClick={handleAdd}
                                className="mt-4 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                            >
                                Add Your Availability
                            </button>

                        </div>

                    ) : (

                        <div className="divide-y divide-slate-100">

                            {days.map((currentDay) => {

                                const item =
                                    availability.find(
                                        (entry) =>
                                            entry.day === currentDay
                                    );


                                return (

                                    <div
                                        key={currentDay}
                                        className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
                                    >

                                        <div>

                                            <p className="font-medium text-slate-800">
                                                {currentDay}
                                            </p>


                                            {item ? (

                                                <p className="mt-1 text-sm text-slate-500">

                                                    {item.startTime}
                                                    {" - "}
                                                    {item.endTime}

                                                </p>

                                            ) : (

                                                <p className="mt-1 text-sm text-slate-400">
                                                    Not available
                                                </p>

                                            )}

                                        </div>


                                        {item && (

                                            <div className="flex gap-2">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleEdit(item)
                                                    }
                                                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                                                >
                                                    Edit
                                                </button>


                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDelete(item.id)
                                                    }
                                                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        )}

                                    </div>

                                );

                            })}

                        </div>

                    )}

                </div>

            </div>

        </DashboardLayout>

    );

};


export default DoctorAvailability;