const prisma = require("../prisma");
const { createNotification } = require("../services/notificationService");


// Patient creates appointment
// const createAppointment = async (req, res) => {
//     try {

//         const {
//             doctorId,
//             date,
//             notes
//         } = req.body;

//         const appointmentDate = new Date(date);

// if (appointmentDate <= new Date()) {
//     return res.status(400).json({
//         message: "Appointment date must be in the future."
//     });
// }


//         // Get logged-in patient
//         const patient = await prisma.patient.findUnique({
//             where: {
//                 userId: req.user.id
//             }
//         });


//         if (!patient) {
//             return res.status(404).json({
//                 message: "Patient profile not found"
//             });
//         }


//         // Check doctor exists
//         const doctor = await prisma.doctor.findUnique({
//             where: {
//                 id: doctorId
//             }
//         });


//         if (!doctor) {
//             return res.status(404).json({
//                 message: "Doctor not found"
//             });
//         }

//         const existingAppointment = await prisma.appointment.findFirst({
//     where: {
//         doctorId,
//         date: appointmentDate,
//         status: {
//             in: ["PENDING", "APPROVED"]
//         }
//     }
// });

// if (existingAppointment) {
//     return res.status(400).json({
//         message: "Doctor already has an appointment at this time."
//     });
// }


//         // Create appointment
//         const appointment = await prisma.appointment.create({
//             data: {
//                 date: appointmentDate,
//                 notes,
//                 status: "PENDING",
//                 doctorId,
//                 patientId: patient.id
//             },
//             include: {
//                 doctor: {
//                     include: {
//                         user: {
//                             select: {
//                                 name: true,
//                                 email: true
//                             }
//                         }
//                     }
//                 },
//                 patient: {
//                     include: {
//                         user: {
//                             select: {
//                                 name: true,
//                                 email: true
//                             }
//                         }
//                     }
//                 }
//             }
//         });


//         res.status(201).json({
//             message: "Appointment created successfully",
//             appointment
//         });


//     } catch (error) {

//         res.status(500).json({
//             error: error.message
//         });

//     }
// };

// Patient creates appointment

const createAppointment = async (req, res) => {

    try {

        const {
            doctorId,
            date,
            notes
        } = req.body;


        const appointmentDate = new Date(date);


        // Validate date
        if (isNaN(appointmentDate)) {

            return res.status(400).json({
                message: "Invalid appointment date."
            });

        }


        // Appointment must be in future

        if (appointmentDate <= new Date()) {

            return res.status(400).json({
                message: "Appointment date must be in the future."
            });

        }


        // Find logged-in patient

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


        // Check doctor exists

        const doctor = await prisma.doctor.findUnique({

            where: {
                id: Number(doctorId)
            }

        });


        if (!doctor) {

            return res.status(404).json({
                message: "Doctor not found."
            });

        }


        /*
            Check doctor's availability
        */

        const dayName = appointmentDate
            .toLocaleString(
                "en-US",
                {
                    weekday: "long"
                }
            )
            .toUpperCase();


        const availability =
            await prisma.availability.findFirst({

                where: {

                    doctorId: doctor.id,

                    day: dayName

                }

            });


        if (!availability) {

            return res.status(400).json({

                message:
                    "Doctor is not available on this day."

            });

        }


        /*
            Check appointment time
        */

        const requestedTime =
            appointmentDate
                .toTimeString()
                .substring(0, 5);


        if (

            requestedTime < availability.startTime ||

            requestedTime > availability.endTime

        ) {

            return res.status(400).json({

                message:
                    "Appointment time is outside doctor's availability."

            });

        }


        /*
            Prevent double booking
        */

        const existingAppointment =
            await prisma.appointment.findFirst({

                where: {

                    doctorId: doctor.id,

                    date: appointmentDate,

                    status: {

                        in: [
                            "PENDING",
                            "APPROVED"
                        ]

                    }

                }

            });


        if (existingAppointment) {

            return res.status(400).json({

                message:
                    "Doctor already has an appointment at this time."

            });

        }


        /*
            Create appointment
        */

        const appointment =
            await prisma.appointment.create({

                data: {

                    date: appointmentDate,

                    notes,

                    status: "PENDING",

                    doctorId: doctor.id,

                    patientId: patient.id

                },


                include: {

                    doctor: {

                        include: {

                            user: {

                                select: {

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

                                    name: true,

                                    email: true

                                }

                            }

                        }

                    }

                }

            });


        /*
            Notify doctor that a new appointment
            has been booked
        */

        try {

            await createNotification({

                userId: doctor.userId,

                type: "APPOINTMENT_BOOKED",

                message:
                    "A new appointment has been booked."

            });

        } catch (notificationError) {

            console.error(
                "Notification error:",
                notificationError
            );

        }


        res.status(201).json({

            message:
                "Appointment created successfully",

            appointment

        });


    } catch (error) {


        res.status(500).json({

            error: error.message

        });


    }

};


// Patient views own appointments
const getMyAppointments = async (req, res) => {
    try {


        const patient = await prisma.patient.findUnique({
            where: {
                userId: req.user.id
            }
        });


        if (!patient) {
            return res.status(404).json({
                message: "Patient profile not found"
            });
        }


        const appointments = await prisma.appointment.findMany({
            where: {
                patientId: patient.id
            },
            include: {
                doctor: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                email: true
                            }
                        }
                    }
                }
            }
        });


        res.json(appointments);


    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};





// Doctor views appointments
const getDoctorAppointments = async (req, res) => {
    try {

        const doctor = await prisma.doctor.findUnique({
            where: {
                userId: req.user.id
            }
        });

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor profile not found"
            });
        }

        const appointments = await prisma.appointment.findMany({

            where: {
                doctorId: doctor.id
            },

            include: {

                patient: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                email: true
                            }
                        }
                    }
                },

                // Check whether this appointment
                // already has a medical record
                medicalRecord: {
                    select: {
                        id: true
                    }
                }

            },

            orderBy: {
                date: "desc"
            }

        });

        res.json(appointments);

    } catch (error) {

        console.error(
            "Get doctor appointments error:",
            error
        );

        res.status(500).json({
            error: error.message
        });

    }
};

// Doctor: Get one appointment
const getAppointmentById = async (req, res) => {
    try {

        const appointmentId = Number(req.params.id);

        if (
            !Number.isInteger(appointmentId) ||
            appointmentId <= 0
        ) {
            return res.status(400).json({
                message: "Invalid appointment ID."
            });
        }


        // Find logged-in doctor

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


        // Find appointment

        const appointment =
            await prisma.appointment.findUnique({

                where: {
                    id: appointmentId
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

                    medicalRecord: {
                        select: {
                            id: true,
                            diagnosis: true,
                            notes: true,
                            prescription: true,
                            createdAt: true
                        }
                    }

                }

            });


        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found."
            });
        }


        // Make sure this appointment belongs
        // to the logged-in doctor

        if (appointment.doctorId !== doctor.id) {
            return res.status(403).json({
                message:
                    "You are not authorized to view this appointment."
            });
        }


        return res.json(appointment);

    } catch (error) {

        console.error(
            "Get appointment by ID error:",
            error
        );

        return res.status(500).json({
            error: error.message
        });

    }
};



// Doctor updates appointment status
// const updateAppointmentStatus = async (req, res) => {
//     try {

//         const { status } = req.body;


//         // Validate status
//         const allowedStatus = [
//             "PENDING",
//             "APPROVED",
//             "REJECTED",
//             "COMPLETED",
//             "CANCELLED"
//         ];


//         if (!allowedStatus.includes(status)) {
//             return res.status(400).json({
//                 message: "Invalid appointment status."
//             });
//         }



//         // Find appointment
//         const appointment = await prisma.appointment.findUnique({
//             where: {
//                 id: Number(req.params.id)
//             }
//         });


//         if (!appointment) {
//             return res.status(404).json({
//                 message: "Appointment not found"
//             });
//         }



//         // Find logged-in doctor's profile
//         const doctor = await prisma.doctor.findUnique({
//             where: {
//                 userId: req.user.id
//             }
//         });


//         if (!doctor) {
//             return res.status(404).json({
//                 message: "Doctor profile not found"
//             });
//         }



//         // Check ownership
//         if (appointment.doctorId !== doctor.id) {
//             return res.status(403).json({
//                 message: "You are not authorized to update this appointment."
//             });
//         }



//         // Update appointment status
//         const updatedAppointment = await prisma.appointment.update({
//             where: {
//                 id: Number(req.params.id)
//             },
//             data: {
//                 status
//             }
//         });



//         res.json({
//             message: "Appointment status updated successfully",
//             appointment: updatedAppointment
//         });



//     } catch (error) {

//         res.status(500).json({
//             error: error.message
//         });

//     }
// };

// Doctor updates appointment status
// const updateAppointmentStatus = async (req, res) => {
//     try {
//         const appointmentId = Number(req.params.id);
//         const { status } = req.body;

//         // Validate appointment ID
//         if (!Number.isInteger(appointmentId) || appointmentId <= 0) {
//             return res.status(400).json({
//                 message: "Invalid appointment ID."
//             });
//         }

//         // Allowed statuses
//         const allowedStatus = [
//             "PENDING",
//             "APPROVED",
//             "REJECTED",
//             "COMPLETED",
//             "CANCELLED"
//         ];

//         if (!allowedStatus.includes(status)) {
//             return res.status(400).json({
//                 message: "Invalid appointment status."
//             });
//         }

//         // Find logged-in doctor
//         const doctor = await prisma.doctor.findUnique({
//             where: {
//                 userId: req.user.id
//             }
//         });

//         if (!doctor) {
//             return res.status(404).json({
//                 message: "Doctor profile not found."
//             });
//         }

//         // Find appointment
//         const appointment = await prisma.appointment.findUnique({
//             where: {
//                 id: appointmentId
//             }
//         });

//         if (!appointment) {
//             return res.status(404).json({
//                 message: "Appointment not found."
//             });
//         }

//         // Verify doctor owns the appointment
//         if (appointment.doctorId !== doctor.id) {
//             return res.status(403).json({
//                 message:
//                     "You are not authorized to update this appointment."
//             });
//         }

//         // Don't allow updating to the same status
//         if (appointment.status === status) {
//             return res.status(400).json({
//                 message:
//                     `Appointment is already ${appointment.status}.`
//             });
//         }

//         // Define allowed status transitions
//         const allowedTransitions = {
//             PENDING: ["APPROVED", "REJECTED", "CANCELLED"],
//             APPROVED: ["COMPLETED", "CANCELLED"],
//             REJECTED: [],
//             COMPLETED: [],
//             CANCELLED: []
//         };

//         const allowedNextStatuses =
//             allowedTransitions[appointment.status];

//         if (!allowedNextStatuses.includes(status)) {
//             return res.status(400).json({
//                 message:
//                     `Appointment cannot be changed from ${appointment.status} to ${status}.`
//             });
//         }

//         // Update appointment
//         const updatedAppointment =
//             await prisma.appointment.update({
//                 where: {
//                     id: appointmentId
//                 },
//                 data: {
//                     status
//                 }
//             });

//         return res.json({
//             message:
//                 "Appointment status updated successfully.",
//             appointment: updatedAppointment
//         });

//     } catch (error) {

//         console.error(
//             "Update appointment status error:",
//             error
//         );

//         return res.status(500).json({
//             error: error.message
//         });
//     }
// };


const updateAppointmentStatus = async (req, res) => {
    try {

        const { status } = req.body;


        // Validate status
        const allowedStatus = [
            "PENDING",
            "APPROVED",
            "REJECTED",
            "COMPLETED",
            "CANCELLED"
        ];


        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "Invalid appointment status."
            });
        }


        // Find appointment
        const appointment = await prisma.appointment.findUnique({
            where: {
                id: Number(req.params.id)
            }
        });


        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }


        // Find logged-in doctor's profile
        const doctor = await prisma.doctor.findUnique({
            where: {
                userId: req.user.id
            }
        });


        if (!doctor) {
            return res.status(404).json({
                message: "Doctor profile not found"
            });
        }


        // Check ownership
        if (appointment.doctorId !== doctor.id) {
            return res.status(403).json({
                message:
                    "You are not authorized to update this appointment."
            });
        }


        // Update appointment status
        const updatedAppointment = await prisma.appointment.update({
            where: {
                id: Number(req.params.id)
            },
            data: {
                status
            }
        });


        // Create notification for the patient
        // Only send notifications for approval or rejection
        if (status === "APPROVED" || status === "REJECTED") {

            const patient = await prisma.patient.findUnique({
                where: {
                    id: appointment.patientId
                }
            });


            if (patient) {

                const notificationType =
                    status === "APPROVED"
                        ? "APPOINTMENT_APPROVED"
                        : "APPOINTMENT_REJECTED";


                const notificationMessage =
                    status === "APPROVED"
                        ? "Your appointment has been approved by the doctor."
                        : "Your appointment has been rejected by the doctor.";


                await createNotification({
                    userId: patient.userId,
                    type: notificationType,
                    message: notificationMessage
                });

            }
        }


        res.json({
            message: "Appointment status updated successfully",
            appointment: updatedAppointment
        });


    } catch (error) {

        console.error("Update appointment status error:", error);

        res.status(500).json({
            error: error.message
        });

    }
};

// Patient cancels own appointment
const cancelAppointment = async (req, res) => {
try {

    const appointmentId = Number(req.params.id);


    // Find logged-in patient
    const patient = await prisma.patient.findUnique({
        where: {
            userId: req.user.id
        }
    });


    if (!patient) {
        return res.status(404).json({
            message: "Patient profile not found"
        });
    }



    // Find appointment
    const appointment = await prisma.appointment.findUnique({
        where: {
            id: appointmentId
        },
        include: {
            doctor: {
                select: {
                    userId: true
                }
            }
        }
    });



    if (!appointment) {
        return res.status(404).json({
            message: "Appointment not found"
        });
    }



    // Check ownership
    if (appointment.patientId !== patient.id) {
        return res.status(403).json({
            message: "You are not authorized to cancel this appointment."
        });
    }



    // Check current status
    if (
        appointment.status === "COMPLETED" ||
        appointment.status === "REJECTED" ||
        appointment.status === "CANCELLED"
    ) {
        return res.status(400).json({
            message: `Appointment cannot be cancelled because it is already ${appointment.status}`
        });
    }



    // Cancel appointment
    const updatedAppointment = await prisma.appointment.update({
        where: {
            id: appointmentId
        },
        data: {
            status: "CANCELLED"
        }
    });



    // Notify doctor
    await createNotification({
        userId: appointment.doctor.userId,
        type: "APPOINTMENT_CANCELLED",
        message: "A patient has cancelled an appointment."
    });



    res.json({
        message: "Appointment cancelled successfully",
        appointment: updatedAppointment
    });



} catch(error) {

    console.error("Cancel appointment error:", error);

    res.status(500).json({
        error: error.message
    });

}
};


module.exports = {
    createAppointment,
    getMyAppointments,
    getDoctorAppointments,
    getAppointmentById,
    updateAppointmentStatus,
    cancelAppointment
};