const { cleanEnv, str, port, url, num } = require("envalid");

const env = cleanEnv(process.env, {
    NODE_ENV: str({
        default: "development",
        choices: ["development", "production", "test"],
    }),

    PORT: port({
        default: 3000,
    }),

    MONGO_URI: str(),

    MONGO_DNS_SERVERS: str({ default: "8.8.8.8,1.1.1.1" }),

    JWT_SECRET: str(),

    JWT_EXPIRES_IN: str(),

    CLOUDINARY_CLOUD_NAME: str(),

    CLOUDINARY_API_KEY: str(),

    CLOUDINARY_API_SECRET: str(),

    EMAIL_USER: str(),

    EMAIL_PASS: str(),

    ADMIN_EMAIL: str({ default: "" }),

    CLIENT_URL: str({ default: "http://localhost:5173" }),

    GROQ_API_KEY: str({ default: "" }),

    GROQ_MODEL: str({ default: "llama-3.1-8b-instant" }),

    AI_TEMPERATURE: num({ default: 0.7 }),

    AI_MAX_TOKENS: num({ default: 300 }),
});

module.exports = env;