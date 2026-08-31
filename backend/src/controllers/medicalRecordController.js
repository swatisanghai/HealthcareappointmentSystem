const prisma = require("../prisma");


// CREATE MEDICAL RECORD
// Doctor creates a medical record for their completed appointment

const createMedicalRecord = async (req, res) => {

    try {

        const {
            appointmentId,
            diagnosis,
            notes,
            prescription
        } = req.body;


        // Validate appointment ID

        if (!appointmentId) {

            return res.status(400).json({
                message: "Appointment ID is required."
            });

        }


        // Validate diagnosis

        if (
            !diagnosis ||
            diagnosis.trim() === ""
        ) {

            return res.status(400).json({
                message: "Diagnosis is required."
            });

        }


        // Convert appointment ID to number

        const parsedAppointmentId =
            Number(appointmentId);


        // Validate appointment ID

        if (
            !Number.isInteger(parsedAppointmentId) ||
            parsedAppointmentId <= 0
        ) {

            return res.status(400).json({
                message: "Invalid appointment ID."
            });

        }


        // Find logged-in doctor's profile

        const doctor =
            await prisma.doctor.findUnique({

                where: {
                    userId: req.user.id
                }

            });


        if (!doctor) {

            return res.status(404).json({
                message: "Doctor profile not found."
            });

        }


        // Find appointment

        const appointment =
            await prisma.appointment.findUnique({

                where: {
                    id: parsedAppointmentId
                }

            });


        if (!appointment) {

            return res.status(404).json({
                message: "Appointment not found."
            });

        }


        // Verify doctor owns this appointment

        if (
            appointment.doctorId !==
            doctor.id
        ) {

            return res.status(403).json({

                message:
                    "You are not authorized to create a medical record for this appointment."

            });

        }


        // Medical record can only be created
        // for a completed appointment

        if (
            appointment.status !==
            "COMPLETED"
        ) {

            return res.status(400).json({

                message:
                    "Medical record can only be created for a completed appointment."

            });

        }


        // Check whether a medical record
        // already exists for THIS appointment

        const existingRecord =
            await prisma.medicalRecord.findUnique({

                where: {
                    appointmentId:
                        parsedAppointmentId
                }

            });


        if (existingRecord) {

            return res.status(400).json({

                message:
                    "A medical record already exists for this appointment."

            });

        }


        // Create medical record

        const medicalRecord =
            await prisma.medicalRecord.create({

                data: {

                    diagnosis:
                        diagnosis.trim(),

                    notes:
                        notes
                            ? notes.trim()
                            : null,

                    prescription:
                        prescription
                            ? prescription.trim()
                            : null,

                    doctorId:
                        doctor.id,

                    patientId:
                        appointment.patientId,

                    appointmentId:
                        parsedAppointmentId

                },


                include: {

                    doctor: {

                        include: {

                            user: {

                                select: {

                                    id: true,
                                    name: true,
                                    email: true

                                }

                            }

                        }

                    },


                    patient: {

                        include: {

                            user: {

                                select: {

                                    id: true,
                                    name: true,
                                    email: true

                                }

                            }

                        }

                    },


                    appointment: {

                        select: {

                            id: true,
                            date: true,
                            status: true,
                            notes: true

                        }

                    }

                }

            });


        return res.status(201).json({

            message:
                "Medical record created successfully.",

            medicalRecord

        });


    } catch (error) {

        console.error(
            "Create medical record error:",
            error
        );


        return res.status(500).json({

            error:
                error.message

        });

    }

};



// PATIENT: GET MY MEDICAL RECORDS

const getMyMedicalRecords = async (req, res) => {

    try {

        // Find logged-in patient

        const patient =
            await prisma.patient.findUnique({

                where: {
                    userId: req.user.id
                }

            });


        if (!patient) {

            return res.status(404).json({

                message:
                    "Patient profile not found."

            });

        }


        // Get all records belonging to this patient

        const medicalRecords =
            await prisma.medicalRecord.findMany({

                where: {

                    patientId:
                        patient.id

                },


                include: {

                    doctor: {

                        include: {

                            user: {

                                select: {

                                    id: true,
                                    name: true,
                                    email: true

                                }

                            }

                        }

                    },


                    appointment: {

                        select: {

                            id: true,
                            date: true,
                            status: true

                        }

                    }

                },


                orderBy: {

                    createdAt:
                        "desc"

                }

            });


        return res.json(
            medicalRecords
        );


    } catch (error) {

        console.error(
            "Get patient medical records error:",
            error
        );


        return res.status(500).json({

            error:
                error.message

        });

    }

};



// DOCTOR: GET MY MEDICAL RECORDS

const getDoctorMedicalRecords = async (req, res) => {

    try {

        // Find logged-in doctor

        const doctor =
            await prisma.doctor.findUnique({

                where: {
                    userId: req.user.id
                }

            });


        if (!doctor) {

            return res.status(404).json({

                message:
                    "Doctor profile not found."

            });

        }


        // Get records created by this doctor

        const medicalRecords =
            await prisma.medicalRecord.findMany({

                where: {

                    doctorId:
                        doctor.id

                },


                include: {

                    patient: {

                        include: {

                            user: {

                                select: {

                                    id: true,
                                    name: true,
                                    email: true

                                }

                            }

                        }

                    },


                    appointment: {

                        select: {

                            id: true,
                            date: true,
                            status: true

                        }

                    }

                },


                orderBy: {

                    createdAt:
                        "desc"

                }

            });


        return res.json(
            medicalRecords
        );


    } catch (error) {

        console.error(
            "Get doctor medical records error:",
            error
        );


        return res.status(500).json({

            error:
                error.message

        });

    }

};



// DOCTOR: GET PATIENTS SEEN BY THIS DOCTOR

const getDoctorPatients = async (req, res) => {

    try {

        // Find logged-in doctor

        const doctor =
            await prisma.doctor.findUnique({

                where: {
                    userId: req.user.id
                }

            });


        if (!doctor) {

            return res.status(404).json({

                message:
                    "Doctor profile not found."

            });

        }


        // Find patients who have appointments
        // with this doctor

        const appointments =
            await prisma.appointment.findMany({

                where: {

                    doctorId:
                        doctor.id

                },


                select: {

                    patient: {

                        include: {

                            user: {

                                select: {

                                    id: true,
                                    name: true,
                                    email: true

                                }

                            }

                        }

                    }

                }

            });


        // Remove duplicate patients

        const patientsMap =
            new Map();


        appointments.forEach(
            (appointment) => {

                const patient =
                    appointment.patient;


                if (patient) {

                    patientsMap.set(
                        patient.id,
                        patient
                    );

                }

            }
        );


        const patients =
            Array.from(
                patientsMap.values()
            );


        return res.json(
            patients
        );


    } catch (error) {

        console.error(
            "Get doctor patients error:",
            error
        );


        return res.status(500).json({

            error:
                error.message

        });

    }

};



// DOCTOR: GET MEDICAL RECORDS FOR ONE PATIENT
//
// patientId is the PATIENT ID,
// NOT the medical record ID.
//
// Example:
// GET /medical-records/patient/5

const getDoctorPatientMedicalRecords =
    async (req, res) => {

        try {

            const patientId =
                Number(
                    req.params.patientId
                );


            // Validate patient ID

            if (
                !Number.isInteger(patientId) ||
                patientId <= 0
            ) {

                return res.status(400).json({

                    message:
                        "Invalid patient ID."

                });

            }


            // Find logged-in doctor

            const doctor =
                await prisma.doctor.findUnique({

                    where: {
                        userId: req.user.id
                    }

                });


            if (!doctor) {

                return res.status(404).json({

                    message:
                        "Doctor profile not found."

                });

            }


            // Check that patient exists

            const patient =
                await prisma.patient.findUnique({

                    where: {
                        id: patientId
                    }

                });


            if (!patient) {

                return res.status(404).json({

                    message:
                        "Patient not found."

                });

            }


            // Verify that this patient has
            // an appointment with this doctor

            const appointment =
                await prisma.appointment.findFirst({

                    where: {

                        doctorId:
                            doctor.id,

                        patientId:
                            patientId

                    }

                });


            if (!appointment) {

                return res.status(403).json({

                    message:
                        "You are not authorized to view this patient's medical records."

                });

            }


            // Get ALL medical records for this patient
            // created by this doctor

            const medicalRecords =
                await prisma.medicalRecord.findMany({

                    where: {

                        patientId:
                            patientId,

                        doctorId:
                            doctor.id

                    },


                    include: {

                        doctor: {

                            include: {

                                user: {

                                    select: {

                                        id: true,
                                        name: true,
                                        email: true

                                    }

                                }

                            }

                        },


                        patient: {

                            include: {

                                user: {

                                    select: {

                                        id: true,
                                        name: true,
                                        email: true

                                    }

                                }

                            }

                        },


                        appointment: {

                            select: {

                                id: true,
                                date: true,
                                status: true,
                                notes: true

                            }

                        }

                    },


                    orderBy: {

                        createdAt:
                            "desc"

                    }

                });


            return res.json(
                medicalRecords
            );


        } catch (error) {

            console.error(
                "Get doctor patient medical records error:",
                error
            );


            return res.status(500).json({

                error:
                    error.message

            });

        }

    };



// GET MEDICAL RECORD BY ID
//
// Patient can view their own record.
// Doctor can view records they created.

const getMedicalRecordById =
    async (req, res) => {

        try {

            const recordId =
                Number(
                    req.params.id
                );


            // Validate record ID

            if (
                !Number.isInteger(recordId) ||
                recordId <= 0
            ) {

                return res.status(400).json({

                    message:
                        "Invalid medical record ID."

                });

            }


            // Find medical record

            const medicalRecord =
                await prisma.medicalRecord.findUnique({

                    where: {

                        id:
                            recordId

                    },


                    include: {

                        doctor: {

                            include: {

                                user: {

                                    select: {

                                        id: true,
                                        name: true,
                                        email: true

                                    }

                                }

                            }

                        },


                        patient: {

                            include: {

                                user: {

                                    select: {

                                        id: true,
                                        name: true,
                                        email: true

                                    }

                                }

                            }

                        },


                        appointment: {

                            select: {

                                id: true,
                                date: true,
                                status: true,
                                notes: true

                            }

                        }

                    }

                });


            if (!medicalRecord) {

                return res.status(404).json({

                    message:
                        "Medical record not found."

                });

            }


            // ================================================
            // PATIENT AUTHORIZATION
            // ================================================

            if (
                req.user.role ===
                "PATIENT"
            ) {

                const patient =
                    await prisma.patient.findUnique({

                        where: {

                            userId:
                                req.user.id

                        }

                    });


                if (!patient) {

                    return res.status(404).json({

                        message:
                            "Patient profile not found."

                    });

                }


                if (
                    medicalRecord.patientId !==
                    patient.id
                ) {

                    return res.status(403).json({

                        message:
                            "You are not authorized to view this medical record."

                    });

                }

            }


            // ================================================
            // DOCTOR AUTHORIZATION
            // ================================================

            if (
                req.user.role ===
                "DOCTOR"
            ) {

                const doctor =
                    await prisma.doctor.findUnique({

                        where: {

                            userId:
                                req.user.id

                        }

                    });


                if (!doctor) {

                    return res.status(404).json({

                        message:
                            "Doctor profile not found."

                    });

                }


                if (
                    medicalRecord.doctorId !==
                    doctor.id
                ) {

                    return res.status(403).json({

                        message:
                            "You are not authorized to view this medical record."

                    });

                }

            }


            return res.json(
                medicalRecord
            );


        } catch (error) {

            console.error(
                "Get medical record error:",
                error
            );


            return res.status(500).json({

                error:
                    error.message

            });

        }

    };



// DOCTOR: UPDATE MEDICAL RECORD

const updateMedicalRecord =
    async (req, res) => {

        try {

            const recordId =
                Number(
                    req.params.id
                );


            const {
                diagnosis,
                notes,
                prescription
            } = req.body;


            // Validate record ID

            if (
                !Number.isInteger(recordId) ||
                recordId <= 0
            ) {

                return res.status(400).json({

                    message:
                        "Invalid medical record ID."

                });

            }


            // Validate diagnosis

            if (
                !diagnosis ||
                diagnosis.trim() === ""
            ) {

                return res.status(400).json({

                    message:
                        "Diagnosis is required."

                });

            }


            // Find logged-in doctor

            const doctor =
                await prisma.doctor.findUnique({

                    where: {

                        userId:
                            req.user.id

                    }

                });


            if (!doctor) {

                return res.status(404).json({

                    message:
                        "Doctor profile not found."

                });

            }


            // Find medical record

            const medicalRecord =
                await prisma.medicalRecord.findUnique({

                    where: {

                        id:
                            recordId

                    }

                });


            if (!medicalRecord) {

                return res.status(404).json({

                    message:
                        "Medical record not found."

                });

            }


            // Verify doctor owns this record

            if (
                medicalRecord.doctorId !==
                doctor.id
            ) {

                return res.status(403).json({

                    message:
                        "You are not authorized to update this medical record."

                });

            }


            // Update medical record

            const updatedMedicalRecord =
                await prisma.medicalRecord.update({

                    where: {

                        id:
                            recordId

                    },


                    data: {

                        diagnosis:
                            diagnosis.trim(),


                        notes:
                            notes !== undefined
                                ? notes
                                    ? notes.trim()
                                    : null
                                : undefined,


                        prescription:
                            prescription !== undefined
                                ? prescription
                                    ? prescription.trim()
                                    : null
                                : undefined

                    },


                    include: {

                        patient: {

                            include: {

                                user: {

                                    select: {

                                        id: true,
                                        name: true,
                                        email: true

                                    }

                                }

                            }

                        },


                        doctor: {

                            include: {

                                user: {

                                    select: {

                                        id: true,
                                        name: true,
                                        email: true

                                    }

                                }

                            }

                        },


                        appointment: {

                            select: {

                                id: true,
                                date: true,
                                status: true,
                                notes: true

                            }

                        }

                    }

                });


            return res.json({

                message:
                    "Medical record updated successfully.",

                medicalRecord:
                    updatedMedicalRecord

            });


        } catch (error) {

            console.error(
                "Update medical record error:",
                error
            );


            return res.status(500).json({

                error:
                    error.message

            });

        }

    };



// EXPORTS

module.exports = {

    createMedicalRecord,

    getMyMedicalRecords,

    getDoctorMedicalRecords,

    getMedicalRecordById,

    updateMedicalRecord,

    getDoctorPatients,

    getDoctorPatientMedicalRecords

};