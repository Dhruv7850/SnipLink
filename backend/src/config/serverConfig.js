const dotenv = require('dotenv')

dotenv.config()

module.exports = {
    PORT: process.env.PORT || 3000,
    NODE_ENV: process.env.NODE_ENV || "development",
    MONGODB_URL: process.env.MONGODB_URL || "mongodb://localhost:27017/urlShortner",
    JWT_SECRET: process.env.JWT_SECRET || "dev-secret-change-me",
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
    AUTH_COOKIE_NAME: process.env.AUTH_COOKIE_NAME || "auth_token"
};
