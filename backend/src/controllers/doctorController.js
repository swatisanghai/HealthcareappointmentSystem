const prisma = require("../prisma");


const getAllDoctors = async (req, res) => {
    try {

        const doctors = await prisma.doctor.findMany({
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

        res.json(doctors);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};


const getDoctorById = async (req, res) => {
    try {

        const doctor = await prisma.doctor.findUnique({
            where: {
                id: Number(req.params.id)
            },
            include: {
                user: true
            }
        });

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found."
            });
        }

        res.json(doctor);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const createDoctor = async (req, res) => {
    try {
        const { userId, specialization } = req.body;

        // Check if the user exists
        const user = await prisma.user.findUnique({
            where: { id: userId }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        // Check if the user has the DOCTOR role
        if (user.role !== "DOCTOR") {
            return res.status(400).json({
                message: "Selected user is not a doctor."
            });
        }

        // Check if a doctor profile already exists
        const existingDoctor = await prisma.doctor.findUnique({
            where: { userId }
        });

        if (existingDoctor) {
            return res.status(400).json({
                message: "Doctor profile already exists."
            });
        }

        // Create doctor
        const doctor = await prisma.doctor.create({
            data: {
                specialization,
                userId
            }
        });

        res.status(201).json({
            message: "Doctor created successfully.",
            doctor
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const updateDoctor = async (req, res) => {
    try {

        const { specialization } = req.body;

        const doctor = await prisma.doctor.findUnique({
            where: {
                id: Number(req.params.id)
            }
        });

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found."
            });
        }

        const updatedDoctor = await prisma.doctor.update({
            where: {
                id: Number(req.params.id)
            },
            data: {
                specialization
            }
        });

        res.json({
            message: "Doctor updated successfully.",
            doctor: updatedDoctor
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const deleteDoctor = async (req, res) => {
    try {

        const doctor = await prisma.doctor.findUnique({
            where: {
                id: Number(req.params.id)
            }
        });

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found."
            });
        }

        await prisma.doctor.delete({
            where: {
                id: Number(req.params.id)
            }
        });

        res.json({
            message: "Doctor deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    getAllDoctors,
    getDoctorById,
    createDoctor,
    updateDoctor,
    deleteDoctor
};