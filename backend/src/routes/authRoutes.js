const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const { register, login, getProfile } = require("../controllers/authController");
const roleMiddleware = require("../middleware/roleMiddleware");


const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authMiddleware, getProfile);

// Doctor-only route
router.get(
    "/doctor",
    authMiddleware,
    roleMiddleware("DOCTOR"),
    (req, res) => {
        res.json({
            message: "Welcome Doctor"
        });
    }
);

// Patient-only route
router.get(
    "/patient",
    authMiddleware,
    roleMiddleware("PATIENT"),
    (req, res) => {
        res.json({
            message: "Welcome Patient"
        });
    }
);

module.exports = router;