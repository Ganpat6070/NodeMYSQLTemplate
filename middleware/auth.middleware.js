const jwt = require('jsonwebtoken');
const JWT_PASSWORD = process.env.JWT_PASSWORD;

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.json({ success: 0, msg: 'Token Not Found' });

        // Extract token from "Bearer <token>" format
        const token = authHeader.startsWith('Bearer ')
            ? authHeader.slice(7)
            : authHeader;

        if (!token) return res.json({ success: 0, msg: 'Token Not Found' });

        const decoded = jwt.verify(token, JWT_PASSWORD);
        console.log('decoded............', decoded);
        req.user = decoded;
        next();
    } catch (error) {
        console.log('error......', error);
        res.json({ success: 0, msg: error.message || 'Invalid token' })
    }
}

const adminAccessMiddleware = async (req, res, next) => {
    try {
        const decoded = req.user;
        if (decoded.role != 1) return res.json({ success: 0, msg: 'Only Admin can access this API' });
        req.user = decoded;
        next();
    } catch (error) {
        console.log('error......', error);
        res.json({ success: 0, msg: error.message || 'Invalid token' })
    }
}

module.exports = {
    authMiddleware, adminAccessMiddleware
}