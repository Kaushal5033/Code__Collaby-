import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import sendEmail from "../utils/nodeMailer.js";
import dotenv from "dotenv";

dotenv.config();

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body || {};

        if (!email) {
            return res.status(400).json({
                message: "Email is required",
                success: false
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(200).json({
                message: "If an account exists with this email, a reset link has been sent.",
                success: true
            });
        }

        const secret = process.env.TOKEN_SECRET + user.password;
        const token = jwt.sign({ id: user._id }, secret, { expiresIn: '5m' });

        const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${token}`;

        await sendEmail(
            user.email,
            "Password Reset",
            "Click on the given link to reset your password",
            `<div>
                <h1>Click the link below to reset your password</h1>
                <a href="${resetUrl}">Reset Password</a>
                <p>This link expires in 5 minutes.</p>
            </div>`
        );

        return res.status(200).json({
            message: "If an account exists with this email, a reset link has been sent.",
            success: true
        });
    } catch (err) {
        console.error("Error in forgotPassword:", err);
        return res.status(500).json({
            message: "Failed to send reset email",
            success: false
        });
    }
};

const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password, confirmPassword } = req.body || {};

        if (!password || !confirmPassword) {
            return res.status(400).json({
                message: "Password and confirm password are required",
                success: false
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match",
                success: false
            });
        }

        const unverifiedDecoded = jwt.decode(token);
        if (!unverifiedDecoded?.id) {
            return res.status(400).json({
                message: "Invalid password reset link",
                success: false
            });
        }

        const user = await User.findById(unverifiedDecoded.id);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        const secret = process.env.TOKEN_SECRET + user.password;
        jwt.verify(token, secret);

        // Naya password save karein (User model ka pre-save hook ise hash kar dega)
        user.password = password;
        await user.save();

        return res.status(200).json({
            message: "Password reset successfully",
            success: true
        });
    } catch (err) {
        if (err.name === "TokenExpiredError" || err.name === "JsonWebTokenError") {
            return res.status(400).json({
                message: "Password reset link is invalid or has expired",
                success: false
            });
        }

        console.error("Error in resetPassword:", err);
        return res.status(500).json({
            message: "Server error while resetting password",
            success: false
        });
    }
};

export { forgotPassword, resetPassword };
