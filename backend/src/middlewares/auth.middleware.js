import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";

const cookieOptions = {
    httpOnly: true,
    sameSite: "none",
    secure: true,
};

const verifyJwt = async (req, res, next) => {
    try {
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res
                .status(401)
                .clearCookie("accessToken", cookieOptions)
                .clearCookie("refreshToken", cookieOptions)
                .json({ message: "Unauthorized access. Please login again." });
        }

        const decodedToken = jwt.verify(token, process.env.TOKEN_SECRET);

        const user = await User.findById(decodedToken?._id).select("-password -refreshToken");

        if (!user) {
            return res
                .status(401)
                .clearCookie("accessToken", cookieOptions)
                .clearCookie("refreshToken", cookieOptions)
                .json({ message: "Invalid access token: User not found" });
        }

        req.user = {
            _id: user._id,
            email: user.email,
            fullName: user.fullName,
        };

        next();
    } catch (error) {
        if (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError") {
            return res
                .status(401)
                .clearCookie("accessToken", cookieOptions)
                .clearCookie("refreshToken", cookieOptions)
                .json({ message: "Session expired or invalid token. Please login again." });
        }

        return res.status(500).json({ 
            message: "Internal server error while verifying token", 
            error: error.message 
        });
    }
};

export default verifyJwt;