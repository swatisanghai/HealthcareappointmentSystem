const prisma = require("../prisma");

const createNotification = async ({
    userId,
    type,
    message
}) => {

    if (!userId) {
        throw new Error("User ID is required.");
    }

    if (!type) {
        throw new Error("Notification type is required.");
    }

    if (!message || message.trim() === "") {
        throw new Error("Notification message is required.");
    }

    const notification = await prisma.notification.create({
        data: {
            userId,
            type,
            message: message.trim()
        }
    });

    return notification;
};

module.exports = {
    createNotification
};