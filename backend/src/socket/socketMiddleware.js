const jwt = require("jsonwebtoken");
const User = require("../models/User");

const socketMiddleware = async (socket, next) => {
    try {
        const token = socket.handshake.auth?.token;

        if (!token) {
            return next(new Error("Authentication token is required."));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id)
            .select("-password +passwordChangedAt")
            .lean();

        if (!user) {
            return next(new Error("User not found."));
        }

        if (
            user.passwordChangedAt &&
            decoded.iat &&
            decoded.iat * 1000 < new Date(user.passwordChangedAt).getTime() - 1000
        ) {
            return next(new Error("Password was recently changed. Please log in again."));
        }

        delete user.passwordChangedAt;
        socket.user = user;

        next();
    } catch (error) {
        next(new Error("Authentication failed."));
    }
};

module.exports = socketMiddleware;