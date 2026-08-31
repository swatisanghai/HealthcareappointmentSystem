const prisma = require("../prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");



const register = async (req, res) => {
    try {
       const { name, email, password, role } = req.body;
        const existingUser = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

//         const user = await prisma.user.create({
//     data: {
//         name,
//         email,
//         password: hashedPassword,
//         role,

//         doctor: role === "DOCTOR" ? {
//             create: {
//                 specialization
//             }
//         } : undefined,

//         patient: role === "PATIENT" ? {
//             create: {
//                 dateOfBirth,
//                 phone
//             }
//         } : undefined
//     },
//     include:{
//         doctor:true,
//         patient:true
//     }
// });

const user = await prisma.user.create({
    data: {
        name,
        email,
        password: hashedPassword,
        role,

        doctor:
            role === "DOCTOR"
                ? {
                      create: {}
                  }
                : undefined,

        patient:
            role === "PATIENT"
                ? {
                      create: {}
                  }
                : undefined
    },
    include: {
        doctor: true,
        patient: true
    }
});

        res.status(201).json({
            message: "User created successfully",
            user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    }
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};



const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }


        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );


        res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });


    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const getProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: req.user.id
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true
            }
        });

        res.json(user);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const doctorDashboard = (req, res) => {
    res.json({
        message: "Welcome Doctor"
    });
};

const patientDashboard = (req, res) => {
    res.json({
        message: "Welcome Patient"
    });
};

module.exports = {
    register,
    login,
    getProfile,
    doctorDashboard,
    patientDashboard
};