const express = require("express");

const {
    getMyNotifications,
    getUnreadNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead
} = require("../controllers/notificationController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// Get all my notifications
router.get(
    "/",
    authMiddleware,
    getMyNotifications
);


// Get unread notifications
router.get(
    "/unread",
    authMiddleware,
    getUnreadNotifications
);


// Mark all notifications as read
router.put(
    "/read-all",
    authMiddleware,
    markAllNotificationsAsRead
);


// Mark one notification as read
router.put(
    "/:id/read",
    authMiddleware,
    markNotificationAsRead
);


module.exports = router;