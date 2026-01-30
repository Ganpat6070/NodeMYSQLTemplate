const express = require('express');
const admin = require('../controller/user.controller');
const { authMiddleware, adminAccessMiddleware } = require('../middleware/auth.middleware');
const userRoutes = express.Router();

userRoutes.post('/', admin.login);
userRoutes.get('/getUsers', admin.getUsers);
userRoutes.post('/createUser', authMiddleware, adminAccessMiddleware, admin.createUser);

module.exports = userRoutes;