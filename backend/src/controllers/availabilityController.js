const prisma = require("../prisma");


// Create availability
const createAvailability = async (req, res) => {

    try {

        const {
            day,
            startTime,
            endTime
        } = req.body;


        const allowedDays = [
            "MONDAY",
            "TUESDAY",
            "WEDNESDAY",
            "THURSDAY",
            "FRIDAY",
            "SATURDAY",
            "SUNDAY"
        ];


        if (!allowedDays.includes(day)) {
            return res.status(400).json({
                message: "Invalid day."
            });
        }


        const doctor = await prisma.doctor.findUnique({
            where: {
                userId: req.user.id
            }
        });


        if (!doctor) {
            return res.status(404).json({
                message: "Doctor profile not found."
            });
        }


        const existingAvailability =
            await prisma.availability.findFirst({

                where: {
                    doctorId: doctor.id,
                    day
                }

            });


        if (existingAvailability) {

            return res.status(400).json({
                message: "Availability already exists for this day."
            });

        }


        const availability =
            await prisma.availability.create({

                data: {
                    day,
                    startTime,
                    endTime,
                    doctorId: doctor.id
                }

            });


        res.status(201).json({

            message: "Availability created successfully.",

            availability

        });


    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};



// Get logged in doctor's availability
const getMyAvailability = async (req, res) => {

    try {

        const doctor = await prisma.doctor.findUnique({

            where: {
                userId: req.user.id
            }

        });


        if (!doctor) {

            return res.status(404).json({
                message: "Doctor profile not found."
            });

        }


        const availability =
            await prisma.availability.findMany({

                where: {
                    doctorId: doctor.id
                },

                orderBy: {
                    id: "asc"
                }

            });


        res.json(availability);


    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

// Patient views a specific doctor's availability
const getDoctorAvailability = async (req, res) => {
    try {

        const doctorId = Number(req.params.doctorId);

        // Validate doctor ID
        if (!Number.isInteger(doctorId) || doctorId <= 0) {
            return res.status(400).json({
                message: "Invalid doctor ID."
            });
        }

        // Check that doctor exists
        const doctor = await prisma.doctor.findUnique({
            where: {
                id: doctorId
            }
        });

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found."
            });
        }

        // Get doctor's availability
        const availability = await prisma.availability.findMany({
            where: {
                doctorId: doctorId
            },
            orderBy: {
                id: "asc"
            }
        });

        res.json(availability);

    } catch (error) {

        console.error(
            "Get doctor availability error:",
            error
        );

        res.status(500).json({
            error: error.message
        });
    }
};


// Update availability
const updateAvailability = async (req, res) => {

    try {

        const {
            startTime,
            endTime
        } = req.body;


        const doctor = await prisma.doctor.findUnique({

            where: {
                userId: req.user.id
            }

        });


        const availability =
            await prisma.availability.findUnique({

                where: {
                    id: Number(req.params.id)
                }

            });


        if (!availability) {

            return res.status(404).json({
                message: "Availability not found."
            });

        }


        if (availability.doctorId !== doctor.id) {

            return res.status(403).json({
                message: "Not authorized."
            });

        }


        const updatedAvailability =
            await prisma.availability.update({

                where: {
                    id: Number(req.params.id)
                },

                data: {
                    startTime,
                    endTime
                }

            });


        res.json({

            message: "Availability updated successfully.",

            availability: updatedAvailability

        });


    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};




// Delete availability
const deleteAvailability = async (req, res) => {

    try {

        const doctor = await prisma.doctor.findUnique({

            where: {
                userId: req.user.id
            }

        });


        const availability =
            await prisma.availability.findUnique({

                where: {
                    id: Number(req.params.id)
                }

            });


        if (!availability) {

            return res.status(404).json({
                message: "Availability not found."
            });

        }


        if (availability.doctorId !== doctor.id) {

            return res.status(403).json({
                message: "Not authorized."
            });

        }


        await prisma.availability.delete({

            where: {
                id: Number(req.params.id)
            }

        });


        res.json({

            message: "Availability deleted successfully."

        });


    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};



module.exports = {
    createAvailability,
    getMyAvailability,
    getDoctorAvailability,
    updateAvailability,
    deleteAvailability
};