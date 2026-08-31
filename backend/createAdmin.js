const prisma = require("./src/prisma");
const bcrypt = require("bcrypt");

const createAdmin = async () => {
    try {
        const email = "admin@healthcare.com";
        const password = "Admin123!";
        const name = "System Admin";

        const existingAdmin = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (existingAdmin) {
            console.log("Admin user already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: "ADMIN"
            }
        });

        console.log("Admin created successfully:");
        console.log({
            id: admin.id,
            name: admin.name,
            email: admin.email,
            role: admin.role
        });

    } catch (error) {
        console.error("Error creating admin:", error);
    } finally {
        await prisma.$disconnect();
    }
};

createAdmin();