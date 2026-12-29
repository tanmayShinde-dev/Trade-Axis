const express = require("express");

const {
    Signup,
    Login,
    Logout
} = require("../controllers/AuthController");

const {
    userVerification
} = require("../middlewares/AuthMiddleware");

const router = express.Router();

router.post("/signup", Signup);

router.post("/login", Login);

router.post("/logout", Logout);

router.get("/verify", userVerification, (req, res) => {

    res.json({
        success: true,
        username: req.user.username
    });

});

router.get("/check-session", (req, res) => {

    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            success: false
        });
    }

    try {

        require("jsonwebtoken").verify(
            token,
            process.env.TOKEN_KEY
        );

        return res.status(200).json({
            success: true
        });

    } catch (error) {

        return res.status(401).json({
            success: false
        });

    }
});

module.exports = router;