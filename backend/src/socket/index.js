const { Server } = require("socket.io");
const registerSocketEvents = require("./socketEvents");
const socketMiddleware = require("./socketMiddleware");
const logger = require("../middlewares/logger");
const { getAllowedOrigins, isOriginAllowed } = require("../utils/cors");

let io;

const initializeSocket = (server) => {
    const allowedOrigins = getAllowedOrigins();

    io = new Server(server, {
        cors: {
            origin: (origin, callback) => {
                if (isOriginAllowed(origin, allowedOrigins)) {
                    return callback(null, true);
                }
                callback(new Error("Not allowed by CORS"));
            },
            methods: ["GET", "POST"],
            credentials: true,
        },
        pingTimeout: 60000,
        pingInterval: 25000,
    });

    io.use(socketMiddleware);

    io.on("connection", (socket) => {

        logger.info(`🟢 Socket Connected: ${socket.id}`);

        registerSocketEvents(io, socket);

        socket.on("disconnect", () => {

            logger.info(`🔴 Socket Disconnected: ${socket.id}`);

        });

    });

    return io;
};

const getIO = () => {
    if (!io) {
        throw new Error("Socket.IO has not been initialized.");
    }

    return io;
};

module.exports = {
    initializeSocket,
    getIO,
};