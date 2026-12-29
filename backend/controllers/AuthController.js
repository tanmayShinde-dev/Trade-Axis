const { UserModel } = require("../model/UserModel.js");
const { createSecretToken } = require("../util/SecretToken");
const bcrypt = require("bcryptjs");



const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 3 * 24 * 60 * 60 * 1000
};

//SIGNUP

module.exports.Signup = async (req, res) =>{
    try {
        const {email, username, password} = req.body;

        if(!email || !username || !password){
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if(typeof password !== "string" || password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                message: "Invalid password length"
            });
        } 

        const existingUser = await UserModel.findOne({
            email
        });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const user = await UserModel.create({
            email,
            username,
            password
        });

        const token = createSecretToken(user._id);

        res.cookie("token", token, cookieOptions);

        res.status(201).json({
            message: "Signup successful",
            success: true
        });


    } catch (error) {
        if (error.code === 11000){
            return res.status(409).json({
                message: "User already exist"
            });
        }

        res.status(500).json({
            message: "Signup failed"
        });
    }
}

// LOGIN

module.exports.Login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Incorrect email or password"
            });
        }

        const auth = await bcrypt.compare(
            password,
            user.password
        );

        if (!auth) {
            return res.status(401).json({
                message: "Incorrect email or password"
            });
        }

        const token = createSecretToken(user._id);

        res.cookie("token", token, cookieOptions);

        res.status(200).json({
            message: "Login successful",
            success: true
        });

    } catch (error) {

        res.status(500).json({
            message: "Login failed"
        });

    }

};

// LOGOUT

module.exports.Logout = (req, res) => {

    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
    });

    res.json({
        message: "Logout successful",
        success: true
    });

};