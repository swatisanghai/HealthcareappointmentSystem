import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";


const BookAppointment = () => {

    const { token } = useAuth();
    const navigate =  useNavigate();

    const [doctors, setDoctors] = useState([]);

    const [doctorId, setDoctorId] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [notes, setNotes] = useState("");

    const [availability, setAvailability] = useState([]);
    const [loadingAvailability, setLoadingAvailability] = useState(false);

    const [loadingDoctors, setLoadingDoctors] = useState(true);
    const [booking, setBooking] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");


    // Get doctors
    const fetchDoctors = async () => {

        try {

            setLoadingDoctors(true);
            setError("");

            const response = await api.get(
                "/doctors",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setDoctors(response.data);

        } catch (error) {

            console.error(
                "Error fetching doctors:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load doctors."
            );

        } finally {

            setLoadingDoctors(false);

        }

    };


    // Get selected doctor's availability
    const fetchDoctorAvailability = async (selectedDoctorId) => {

        try {

            setLoadingAvailability(true);
            setError("");

            const response = await api.get(
                `/availability/doctor/${selectedDoctorId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(
                "DOCTOR AVAILABILITY:",
                response.data
            );

            setAvailability(response.data);

        } catch (error) {

            console.error(
                "Error fetching doctor availability:",
                error
            );

            setAvailability([]);

            setError(
                error.response?.data?.message ||
                "Unable to load doctor's availability."
            );

        } finally {

            setLoadingAvailability(false);

        }

    };


    useEffect(() => {

        if (token) {
            fetchDoctors();
        }

    }, [token]);


    const handleDoctorChange = (e) => {

        const selectedDoctorId = e.target.value;

        setDoctorId(selectedDoctorId);

        // Clear previous date/time
        setDate("");
        setTime("");

        // Clear previous availability
        setAvailability([]);

        setError("");
        setMessage("");

        if (selectedDoctorId) {

            fetchDoctorAvailability(
                selectedDoctorId
            );

        }

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");


        if (!doctorId) {

            setError("Please select a doctor.");
            return;

        }


        if (!date) {

            setError(
                "Please select an appointment date."
            );

            return;

        }


        if (!time) {

            setError(
                "Please select an appointment time."
            );

            return;

        }


        try {

            setBooking(true);


            const appointmentDate =
                `${date}T${time}`;


            console.log(
                "BOOKING DATA:",
                {
                    doctorId: Number(doctorId),
                    date: appointmentDate,
                    notes
                }
            );


            const response = await api.post(
                "/appointments",
                {
                    doctorId: Number(doctorId),
                    date: appointmentDate,
                    notes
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
                "Appointment booked successfully."
            );


            // Clear form
            setDoctorId("");
            setDate("");
            setTime("");
            setNotes("");
            setAvailability([]);


        } catch (error) {

            console.error(
                "Error booking appointment:",
                error
            );

            console.log(
                "BACKEND ERROR:",
                error.response?.data
            );

            setError(
                error.response?.data?.message ||
                "Unable to book appointment."
            );

        } finally {

            setBooking(false);

        }

    };


    return (

        <div className="mx-auto max-w-3xl space-y-6">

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
                    Book an Appointment
                </h1>

                <p className="mt-1 text-slate-500">
                    Select a doctor and choose a convenient appointment time.
                </p>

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


            {/* Booking form */}

            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-xl bg-white p-6 shadow-sm"
            >

                {/* Doctor */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Doctor
                    </label>


                    {loadingDoctors ? (

                        <p className="text-sm text-slate-500">
                            Loading doctors...
                        </p>

                    ) : (

                        <select
                            value={doctorId}
                            onChange={handleDoctorChange}
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >

                            <option value="">
                                Select a doctor
                            </option>


                            {doctors.map((doctor) => (

                                <option
                                    key={doctor.id}
                                    value={doctor.id}
                                >

                                    {doctor.user?.name ||
                                        `Doctor ${doctor.id}`}

                                    {doctor.specialization
                                        ? ` - ${doctor.specialization}`
                                        : ""}

                                </option>

                            ))}

                        </select>

                    )}

                </div>


                {/* Doctor Availability */}

                {doctorId && (

                    <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">

                        <h3 className="mb-2 text-sm font-semibold text-blue-800">
                            Doctor's Availability
                        </h3>


                        {loadingAvailability ? (

                            <p className="text-sm text-slate-500">
                                Loading availability...
                            </p>

                        ) : availability.length === 0 ? (

                            <p className="text-sm text-red-600">
                                This doctor has no availability configured.
                            </p>

                        ) : (

                            <div className="space-y-1">

                                {availability.map((item) => (

                                    <div
                                        key={item.id}
                                        className="text-sm text-slate-700"
                                    >

                                        <span className="font-medium">
                                            {item.day}
                                        </span>

                                        {" : "}

                                        {item.startTime}
                                        {" - "}
                                        {item.endTime}

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                )}


                {/* Date */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Appointment Date
                    </label>


                    <input
                        type="date"
                        value={date}
                        onChange={(e) =>
                            setDate(e.target.value)
                        }
                        min={
                            new Date()
                                .toISOString()
                                .split("T")[0]
                        }
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                </div>


                {/* Time */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Appointment Time
                    </label>


                    <input
                        type="time"
                        value={time}
                        onChange={(e) =>
                            setTime(e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                </div>


                {/* Notes */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Notes
                    </label>


                    <textarea
                        value={notes}
                        onChange={(e) =>
                            setNotes(e.target.value)
                        }
                        rows="4"
                        placeholder="Optional notes for the doctor"
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                </div>


                {/* Submit */}

                <button
                    type="submit"
                    disabled={
                        booking ||
                        loadingDoctors ||
                        loadingAvailability
                    }
                    className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >

                    {booking
                        ? "Booking Appointment..."
                        : "Book Appointment"
                    }

                </button>

            </form>

        </div>

    );

};


export default BookAppointment;