const express = require("express");

const {
    createAppointment,
    getMyAppointments,
    getDoctorAppointments,
    getAppointmentById,
    updateAppointmentStatus, 
    cancelAppointment
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// Patient: Book appointment
router.post(
    "/",
    authMiddleware,
    roleMiddleware("PATIENT"),
    createAppointment
);


// Patient: View own appointments
router.get(
    "/my",
    authMiddleware,
    roleMiddleware("PATIENT"),
    getMyAppointments
);


// Doctor: View own appointments
router.get(
    "/doctor",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    getDoctorAppointments
);

// Doctor: View one appointment
router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    getAppointmentById
);


// Doctor: Update appointment status
router.put(
    "/:id/status",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    updateAppointmentStatus
);

// Patient cancels appointment
router.put(
    "/:id/cancel",
    authMiddleware,
    roleMiddleware("PATIENT"),
    cancelAppointment
);

module.exports = router;