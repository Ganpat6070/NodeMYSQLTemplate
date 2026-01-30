const express = require('express');
const { authMiddleware } = require('../middleware/auth.middleware');
const userRoutes = require('../routes/user.routes')
const projectRoutes = require('./projecttask.routes')
const routes = express.Router();

routes.use('/login', userRoutes);
routes.use('/users', authMiddleware, userRoutes);
routes.use('/project', authMiddleware, projectRoutes);

module.exports = routes;