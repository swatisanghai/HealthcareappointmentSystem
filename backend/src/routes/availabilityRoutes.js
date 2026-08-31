const express = require("express");

const {
    createAvailability,
    getMyAvailability,
    getDoctorAvailability,
    updateAvailability,
    deleteAvailability
} = require("../controllers/availabilityController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// Doctor: Create availability
router.post(
    "/",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    createAvailability
);


// Doctor: View own availability
router.get(
    "/",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    getMyAvailability
);


// Patient: View a specific doctor's availability
router.get(
    "/doctor/:doctorId",
    authMiddleware,
    roleMiddleware("PATIENT"),
    getDoctorAvailability
);


// Doctor: Update availability
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    updateAvailability
);


// Doctor: Delete availability
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    deleteAvailability
);


module.exports = router;