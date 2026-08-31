const express = require("express");

const {
    getAllPatients,
    getPatientById,
    getMyProfile,
    updateMyProfile,
    deletePatient
} = require("../controllers/patientController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// Admin: get all patients
router.get(
    "/",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getAllPatients
);


// Patient: own profile
router.get(
    "/profile",
    authMiddleware,
    roleMiddleware("PATIENT"),
    getMyProfile
);


// Patient: update own profile
router.put(
    "/profile",
    authMiddleware,
    roleMiddleware("PATIENT"),
    updateMyProfile
);


// Admin: get patient by id
router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    getPatientById
);


// Admin: delete patient
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    deletePatient
);


module.exports = router;