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

router.get("/check-session", userVerification, (req, res) => {

    res.json({
        success: true
    });

});

module.exports = router;