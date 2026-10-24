const mongoose = require("mongoose");
const logger = require("../middlewares/logger");

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI, {
            maxPoolSize: 50,
            minPoolSize: 5,
            socketTimeoutMS: 45000,
            serverSelectionTimeoutMS: 5000,
        });

        logger.info(`🍃 MongoDB Connected: ${connection.connection.host}`);
    } catch (error) {
        logger.error(`❌ Primary MongoDB Connection Failed: ${error.message}`);

        // In development, attempt automatic fallback to local MongoDB if remote Atlas fails
        if (process.env.NODE_ENV !== "production") {
            const localURI = "mongodb://127.0.0.1:27017/sy-digital";
            if (process.env.MONGO_URI !== localURI) {
                try {
                    logger.warn(`🔄 Attempting fallback connection to local MongoDB: ${localURI}`);
                    const fallbackConn = await mongoose.connect(localURI, {
                        maxPoolSize: 50,
                        minPoolSize: 5,
                        serverSelectionTimeoutMS: 3000,
                    });
                    logger.info(`🍃 Local MongoDB Connected (Fallback): ${fallbackConn.connection.host}`);
                    return;
                } catch (fallbackErr) {
                    logger.error(`❌ Local MongoDB Fallback also failed: ${fallbackErr.message}`);
                }
            }
        }

        process.exit(1);
    }
};

module.exports = connectDB;