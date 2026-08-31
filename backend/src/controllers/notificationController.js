const prisma = require("../prisma");


// Patient/Doctor: Get my notifications
const getMyNotifications = async (req, res) => {
    try {

        const notifications = await prisma.notification.findMany({
            where: {
                userId: req.user.id
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.json(notifications);

    } catch (error) {

        console.error("Get notifications error:", error);

        return res.status(500).json({
            error: error.message
        });
    }
};



// Get unread notifications
const getUnreadNotifications = async (req, res) => {
    try {

        const notifications = await prisma.notification.findMany({
            where: {
                userId: req.user.id,
                isRead: false
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.json(notifications);

    } catch (error) {

        console.error(
            "Get unread notifications error:",
            error
        );

        return res.status(500).json({
            error: error.message
        });
    }
};



// Mark one notification as read
const markNotificationAsRead = async (req, res) => {
    try {

        const notificationId = Number(req.params.id);

        if (
            !Number.isInteger(notificationId) ||
            notificationId <= 0
        ) {
            return res.status(400).json({
                message: "Invalid notification ID."
            });
        }


        const notification =
            await prisma.notification.findUnique({
                where: {
                    id: notificationId
                }
            });


        if (!notification) {
            return res.status(404).json({
                message: "Notification not found."
            });
        }


        // Ownership check
        if (notification.userId !== req.user.id) {
            return res.status(403).json({
                message:
                    "You are not authorized to update this notification."
            });
        }


        const updatedNotification =
            await prisma.notification.update({

                where: {
                    id: notificationId
                },

                data: {
                    isRead: true
                }
            });


        return res.json({
            message: "Notification marked as read.",
            notification: updatedNotification
        });

    } catch (error) {

        console.error(
            "Mark notification as read error:",
            error
        );

        return res.status(500).json({
            error: error.message
        });
    }
};



// Mark all notifications as read
const markAllNotificationsAsRead = async (req, res) => {
    try {

        await prisma.notification.updateMany({

            where: {
                userId: req.user.id,
                isRead: false
            },

            data: {
                isRead: true
            }
        });


        return res.json({
            message:
                "All notifications marked as read."
        });

    } catch (error) {

        console.error(
            "Mark all notifications as read error:",
            error
        );

        return res.status(500).json({
            error: error.message
        });
    }
};



module.exports = {
    getMyNotifications,
    getUnreadNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead
};