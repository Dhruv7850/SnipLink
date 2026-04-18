const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const serverConfig = require("../config/serverConfig");

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${hash}`;
}

function comparePassword(password, storedPassword) {
    if (!storedPassword || !storedPassword.includes(":")) {
        return false;
    }

    const [salt, storedHash] = storedPassword.split(":");
    const hash = crypto.scryptSync(password, salt, 64).toString("hex");
    return crypto.timingSafeEqual(
        Buffer.from(hash, "hex"),
        Buffer.from(storedHash, "hex")
    );
}

function buildTokenPayload(user) {
    return {
        sub: user._id.toString(),
        email: user.email,
        name: user.name
    };
}

function createAccessToken(user) {
    return jwt.sign(buildTokenPayload(user), serverConfig.JWT_SECRET, {
        expiresIn: serverConfig.JWT_EXPIRES_IN
    });
}

function verifyAccessToken(token) {
    return jwt.verify(token, serverConfig.JWT_SECRET);
}

function getTokenFromRequest(req) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
        return authHeader.split(" ")[1];
    }

    return req.cookies?.[serverConfig.AUTH_COOKIE_NAME] || null;
}

function getAuthCookieOptions() {
    return {
        httpOnly: true,
        sameSite: "lax",
        secure: serverConfig.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000
    };
}

module.exports = {
    hashPassword,
    comparePassword,
    createAccessToken,
    verifyAccessToken,
    getTokenFromRequest,
    getAuthCookieOptions
};
