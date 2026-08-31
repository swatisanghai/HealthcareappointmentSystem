const prisma = require("../prisma");



// ADMIN: GET DASHBOARD SUMMARY


const getAdminDashboard = async (req, res) => {

    try {

        // Get total number of users
        const totalUsers =
            await prisma.user.count();


        // Get total number of doctors
        const totalDoctors =
            await prisma.doctor.count();


        // Get total number of patients
        const totalPatients =
            await prisma.patient.count();


        // Get total number of appointments
        const totalAppointments =
            await prisma.appointment.count();


        // Get appointment status counts

        const pendingAppointments =
            await prisma.appointment.count({
                where: {
                    status: "PENDING"
                }
            });


        const confirmedAppointments =
            await prisma.appointment.count({
                where: {
                    status: "CONFIRMED"
                }
            });


        const completedAppointments =
            await prisma.appointment.count({
                where: {
                    status: "COMPLETED"
                }
            });


        const cancelledAppointments =
            await prisma.appointment.count({
                where: {
                    status: "CANCELLED"
                }
            });


        return res.json({

            totalUsers,

            totalDoctors,

            totalPatients,

            totalAppointments,

            pendingAppointments,

            confirmedAppointments,

            completedAppointments,

            cancelledAppointments

        });


    } catch (error) {

        console.error(
            "Get admin dashboard error:",
            error
        );


        return res.status(500).json({

            message:
                "Unable to load admin dashboard.",

            error: error.message

        });

    }

};

// ADMIN: UPDATE APPOINTMENT STATUS

const updateAppointmentStatus = async (req, res) => {

    try {

        const { appointmentId } = req.params;
        const { status } = req.body;


        // Allowed appointment statuses

        const allowedStatuses = [
            "SCHEDULED",
            "CONFIRMED",
            "COMPLETED",
            "CANCELLED"
        ];


        // Validate status

        if (!allowedStatuses.includes(status)) {

            return res.status(400).json({

                message: "Invalid appointment status."

            });

        }


        // Check appointment exists

        const appointment =
            await prisma.appointment.findUnique({

                where: {
                    id: Number(appointmentId)
                }

            });


        if (!appointment) {

            return res.status(404).json({

                message: "Appointment not found."

            });

        }


        // Update appointment

        const updatedAppointment =
    await prisma.appointment.update({

        where: {
            id: Number(appointmentId)
        },

        data: {
            status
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

            }

        }

    });


        return res.json({

            message: "Appointment status updated successfully.",

            appointment: updatedAppointment

        });


    } catch (error) {

        console.error(
            "Update appointment status error:",
            error
        );


        return res.status(500).json({

            message:
                "Unable to update appointment status.",

            error: error.message

        });

    }

};

// ADMIN: GET ALL USERS

const getAllUsers = async (req, res) => {

    try {

        const users = await prisma.user.findMany({

            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true
            },

            orderBy: {
                createdAt: "desc"
            }

        });

        return res.json(users);

    } catch (error) {

        console.error(
            "Get all users error:",
            error
        );

        return res.status(500).json({

            message:
                "Unable to load users.",

            error: error.message

        });

    }

};


// ADMIN: GET USER BY ID


const getUserById = async (req, res) => {

    try {

        const userId = Number(req.params.id);

        if (Number.isNaN(userId)) {

            return res.status(400).json({
                message: "Invalid user ID."
            });

        }


        const user = await prisma.user.findUnique({

            where: {
                id: userId
            },

            select: {

                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,

                doctor: {
                    select: {
                        id: true,
                        specialization: true
                    }
                },

                patient: {
                    select: {
                        id: true,
                        dateOfBirth: true,
                        phone: true
                    }
                }

            }

        });


        if (!user) {

            return res.status(404).json({

                message: "User not found."

            });

        }


        return res.json(user);


    } catch (error) {

        console.error(
            "Get user by ID error:",
            error
        );


        return res.status(500).json({

            message:
                "Unable to load user details.",

            error: error.message

        });

    }

};

// ADMIN: GET ALL APPOINTMENTS

const getAllAppointments = async (req, res) => {

    try {

        const appointments = await prisma.appointment.findMany({

            orderBy: {
                date: "desc"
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
                }

            }

        });


        return res.json(appointments);


    } catch (error) {

        console.error(
            "Get all appointments error:",
            error
        );


        return res.status(500).json({

            message:
                "Unable to load appointments.",

            error: error.message

        });

    }

};

// ADMIN: GET ALL APPOINTMENTS

const getAdminAppointments = async (req, res) => {

    try {

        const appointments = await prisma.appointment.findMany({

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
                }
            },

            orderBy: {
                date: "desc"
            }

        });


        return res.json(appointments);


    } catch (error) {

        console.error(
            "Get admin appointments error:",
            error
        );


        return res.status(500).json({

            message: "Unable to load appointments.",

            error: error.message

        });

    }

};

const getAdminAppointmentDetails = async (req, res) => {

    try {

        const appointmentId = Number(
            req.params.appointmentId
        );


        const appointment =
            await prisma.appointment.findUnique({

                where: {
                    id: appointmentId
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
                    }

                }

            });


        if (!appointment) {

            return res.status(404).json({

                message: "Appointment not found."

            });

        }


        return res.json(appointment);


    } catch (error) {

        console.error(
            "Get admin appointment details error:",
            error
        );


        return res.status(500).json({

            message:
                "Unable to load appointment details.",

            error: error.message

        });

    }

};


// EXPORTS

module.exports = {

    getAdminDashboard,
    updateAppointmentStatus,
    getAllUsers,
    getUserById,
    getAllAppointments,
    getAdminAppointments,
    getAdminAppointmentDetails
  

};