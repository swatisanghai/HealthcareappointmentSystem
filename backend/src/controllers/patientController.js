const prisma = require("../prisma");


// Get all patients
const getAllPatients = async (req, res) => {
    try {

        const patients = await prisma.patient.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            }
        });

        res.json(patients);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};


// Get patient by ID
const getPatientById = async (req, res) => {
    try {

        const patient = await prisma.patient.findUnique({
            where: {
                id: Number(req.params.id)
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            }
        });


        if (!patient) {
            return res.status(404).json({
                message: "Patient not found."
            });
        }


        res.json(patient);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};



// Create patient
const createPatient = async (req, res) => {
    try {

        const {
            userId,
            dateOfBirth,
            phone
        } = req.body;


        // Check user exists
        const user = await prisma.user.findUnique({
            where: {
                id: userId
            }
        });


        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }


        // Check role
        if (user.role !== "PATIENT") {
            return res.status(400).json({
                message: "Selected user is not a patient."
            });
        }


        // Check existing patient profile
        const existingPatient = await prisma.patient.findUnique({
            where: {
                userId
            }
        });


        if (existingPatient) {
            return res.status(400).json({
                message: "Patient profile already exists."
            });
        }


        // Create patient
        const patient = await prisma.patient.create({
            data: {
                dateOfBirth,
                phone,
                userId
            }
        });


        res.status(201).json({
            message: "Patient created successfully.",
            patient
        });


    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};



// Update patient
const updateMyProfile = async (req, res) => {
    try {

        const {
            dateOfBirth,
            phone
        } = req.body;


        const patient = await prisma.patient.findUnique({
            where: {
                userId: req.user.id
            }
        });


        if (!patient) {
            return res.status(404).json({
                message: "Patient profile not found."
            });
        }


        const updatedPatient = await prisma.patient.update({
            where: {
                userId: req.user.id
            },
            data: {
                dateOfBirth,
                phone
            }
        });


        res.json({
            message: "Profile updated successfully.",
            patient: updatedPatient
        });


    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};

const getMyProfile = async (req, res) => {
    try {

        const patient = await prisma.patient.findUnique({
            where: {
                userId: req.user.id
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            }
        });


        if (!patient) {
            return res.status(404).json({
                message: "Patient profile not found"
            });
        }


        res.json(patient);


    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};

// Delete patient
const deletePatient = async (req, res) => {
    try {


        const patient = await prisma.patient.findUnique({
            where: {
                id: Number(req.params.id)
            }
        });


        if (!patient) {
            return res.status(404).json({
                message: "Patient not found."
            });
        }


        await prisma.patient.delete({
            where: {
                id: Number(req.params.id)
            }
        });


        res.json({
            message: "Patient deleted successfully."
        });


    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};



module.exports = {
    getAllPatients,
    getPatientById,
    createPatient,
    updateMyProfile,
    deletePatient,
    getMyProfile
};