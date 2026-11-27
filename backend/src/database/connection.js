const mongoose = require("mongoose");
const dns = require("node:dns");
const env = require("../config/env");
const logger = require("../middlewares/logger");

const CONNECT_OPTIONS = {
    maxPoolSize: 50,
    minPoolSize: 5,
    socketTimeoutMS: 45000,
    serverSelectionTimeoutMS: 10000,
};

const isLoopbackDns = (server) => server === "::1" || server.startsWith("127.");

const getConfiguredDnsServers = () =>
    env.MONGO_DNS_SERVERS.split(",")
        .map((server) => server.trim())
        .filter(Boolean);

/**
 * Configure public DNS resolvers for mongodb+srv:// connections when Node's
 * c-ares resolver defaults to a loopback address (common on Windows) or when
 * MONGO_DNS_SERVERS is explicitly provided.
 */
const applySrvDnsServers = (uri, force = false) => {
    if (!uri || !uri.startsWith("mongodb+srv://")) {
        return false;
    }

    const dnsServers = getConfiguredDnsServers();
    if (dnsServers.length === 0) {
        return false;
    }

    const currentServers = dns.getServers();
    const onlyLoopback = currentServers.length === 0 || currentServers.every(isLoopbackDns);

    if (!force && !onlyLoopback && !process.env.MONGO_DNS_SERVERS) {
        return false;
    }

    dns.setServers(dnsServers);
    return true;
};

const connectDB = async () => {
    const uri = process.env.MONGO_URI;
    const dnsAppliedUpfront = applySrvDnsServers(uri);

    try {
        const connection = await mongoose.connect(uri, CONNECT_OPTIONS);
        logger.info(`🍃 MongoDB Connected: ${connection.connection.host}`);
    } catch (error) {
        logger.error(`❌ Primary MongoDB Connection Failed: ${error.message}`);

        if (
            !dnsAppliedUpfront &&
            uri?.startsWith("mongodb+srv://") &&
            /querySrv\s+(ECONNREFUSED|ETIMEOUT|ENOTFOUND|EREFUSED)/i.test(error.message) &&
            applySrvDnsServers(uri, true)
        ) {
            try {
                logger.warn(`🔄 Retrying Atlas connection with DNS resolver: ${dns.getServers().join(", ")}`);
                const retryConnection = await mongoose.connect(uri, {
                    ...CONNECT_OPTIONS,
                    serverSelectionTimeoutMS: 8000,
                });
                logger.info(`🍃 MongoDB Connected: ${retryConnection.connection.host}`);
                return;
            } catch (retryError) {
                logger.error(`❌ Atlas retry failed: ${retryError.message}`);
            }
        }

        // In development, attempt automatic fallback to local MongoDB if remote Atlas fails
        if (process.env.NODE_ENV !== "production") {
            const localURI = "mongodb://127.0.0.1:27017/sy-digital";
            if (uri !== localURI) {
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