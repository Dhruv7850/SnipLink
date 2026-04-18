const User = require("../model/user");
const { getTokenFromRequest, verifyAccessToken } = require("../service/authService");

async function requireAuth(req, res, next) {
    try {
        const token = getTokenFromRequest(req);

        if (!token) {
            return res.status(401).json({ message: "authentication required" });
        }

        const payload = verifyAccessToken(token);
        const user = await User.findById(payload.sub);

        if (!user) {
            return res.status(401).json({ message: "invalid token" });
        }

        req.user = user;
        return next();
    } catch (error) {
        return res.status(401).json({ message: "invalid or expired token" });
    }
}

module.exports = {
    requireAuth
};
