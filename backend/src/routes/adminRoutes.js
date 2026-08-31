const express = require("express");

const {
    getAdminDashboard,
    updateAppointmentStatus,
    getAllUsers,
    getUserById,
    getAllAppointments,
    getAdminAppointments,
    getAdminAppointmentDetails
} = require("../controllers/adminController");

const authMiddleware =
    require("../middleware/authMiddleware");

const roleMiddleware =
    require("../middleware/roleMiddleware");

const router = express.Router();



// ADMIN DASHBOARD


router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getAdminDashboard
);



// ADMIN USERS


router.get(
    "/users",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getAllUsers
);


router.get(
    "/users/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getUserById
);



// ADMIN APPOINTMENTS


router.get(
    "/appointments",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getAdminAppointments
);


router.get(
    "/appointments/:appointmentId",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getAdminAppointmentDetails
);



// ADMIN: UPDATE APPOINTMENT STATUS


router.patch(
    "/appointments/:appointmentId/status",
    authMiddleware,
    roleMiddleware("ADMIN"),
    updateAppointmentStatus
);



// EXPORT


module.exports = router;