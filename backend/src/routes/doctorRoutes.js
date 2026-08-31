const express = require("express");
const {
    getAllDoctors,
    getDoctorById,
    createDoctor,
    updateDoctor,
    deleteDoctor
} = require("../controllers/doctorController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Get all doctors
router.get(
    "/",
    authMiddleware,
    getAllDoctors
);

// Create doctor
router.post(
    "/",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    createDoctor
);
// Get doctor by id
router.get(
    "/:id",
    authMiddleware,
    getDoctorById
);

// Update doctor
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    updateDoctor
);

// Delete doctor
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    deleteDoctor
);
module.exports = router;