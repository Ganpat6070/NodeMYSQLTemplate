const jwt = require('jsonwebtoken');
const JWT_PASSWORD = process.env.JWT_PASSWORD;

module.exports = {
    generateToken: (data) => {
        return jwt.sign(data, JWT_PASSWORD, { expiresIn: '7d' });
    }
}