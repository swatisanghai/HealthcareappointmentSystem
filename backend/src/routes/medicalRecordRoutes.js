// const express = require("express");


// const {
//     createMedicalRecord,
//     getMyMedicalRecords,
//     getDoctorMedicalRecords,
//     getMedicalRecordById,
//     updateMedicalRecord,
//     getDoctorPatients,
//     getDoctorPatientMedicalRecords
// } = require("../controllers/medicalRecordController");


// const authMiddleware =
//     require("../middleware/authMiddleware");

// const roleMiddleware =
//     require("../middleware/roleMiddleware");


// const router = express.Router();




// // DOCTOR: CREATE MEDICAL RECORD


// router.post(
//     "/",
//     authMiddleware,
//     roleMiddleware("DOCTOR"),
//     createMedicalRecord
// );




// // PATIENT: VIEW OWN MEDICAL RECORDS


// router.get(
//     "/my",
//     authMiddleware,
//     roleMiddleware("PATIENT"),
//     getMyMedicalRecords
// );




// // DOCTOR: VIEW ALL MEDICAL RECORDS CREATED BY DOCTOR


// router.get(
//     "/doctor",
//     authMiddleware,
//     roleMiddleware("DOCTOR"),
//     getDoctorMedicalRecords
// );




// // DOCTOR: VIEW PATIENTS


// router.get(
//     "/patients",
//     authMiddleware,
//     roleMiddleware("DOCTOR"),
//     getDoctorPatients
// );




// // DOCTOR: VIEW MEDICAL RECORDS FOR A SPECIFIC PATIENT
// //
// // Example:
// // GET /medical-records/patient/5
// //
// // 5 = Patient ID
// //
// // This is different from /:id below,
// // where id = Medical Record ID.


// router.get(
//     "/patient/:patientId",
//     authMiddleware,
//     roleMiddleware("DOCTOR"),
//     getDoctorPatientMedicalRecords
// );




// // PATIENT OR DOCTOR: VIEW ONE SPECIFIC MEDICAL RECORD
// //
// // Example:
// // GET /medical-records/12
// //
// // 12 = Medical Record ID


// router.get(
//     "/:id",
//     authMiddleware,
//     roleMiddleware("PATIENT", "DOCTOR"),
//     getMedicalRecordById
// );




// // DOCTOR: UPDATE MEDICAL RECORD


// router.put(
//     "/:id",
//     authMiddleware,
//     roleMiddleware("DOCTOR"),
//     updateMedicalRecord
// );



// module.exports = router;
const express = require("express");


const {
    createMedicalRecord,
    getMyMedicalRecords,
    getDoctorMedicalRecords,
    getMedicalRecordById,
    updateMedicalRecord,
    getDoctorPatients,
    getDoctorPatientMedicalRecords
} = require("../controllers/medicalRecordController");


const authMiddleware =
    require("../middleware/authMiddleware");


const roleMiddleware =
    require("../middleware/roleMiddleware");


const router = express.Router();


// ============================================================
// DOCTOR: CREATE MEDICAL RECORD
// ============================================================

router.post(
    "/",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    createMedicalRecord
);


// ============================================================
// PATIENT: VIEW OWN MEDICAL RECORDS
// ============================================================

router.get(
    "/my",
    authMiddleware,
    roleMiddleware("PATIENT"),
    getMyMedicalRecords
);


// ============================================================
// DOCTOR: VIEW ALL MEDICAL RECORDS CREATED BY DOCTOR
// ============================================================

router.get(
    "/doctor",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    getDoctorMedicalRecords
);


// ============================================================
// DOCTOR: VIEW PATIENTS
// ============================================================

router.get(
    "/patients",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    getDoctorPatients
);


// ============================================================
// DOCTOR: VIEW MEDICAL RECORDS FOR A SPECIFIC PATIENT
//
// Example:
// GET /medical-records/patient/5
//
// 5 = Patient ID
// ============================================================

router.get(
    "/patient/:patientId",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    getDoctorPatientMedicalRecords
);


// ============================================================
// PATIENT OR DOCTOR: VIEW ONE SPECIFIC MEDICAL RECORD
//
// Example:
// GET /medical-records/12
//
// 12 = Medical Record ID
// ============================================================

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("PATIENT", "DOCTOR"),
    getMedicalRecordById
);


// ============================================================
// DOCTOR: UPDATE MEDICAL RECORD
//
// Example:
// PUT /medical-records/12
//
// 12 = Medical Record ID
// ============================================================

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    updateMedicalRecord
);


module.exports = router;