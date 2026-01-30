const express = require('express');
const admin = require('../controller/project.controller');
const { adminAccessMiddleware } = require('../middleware/auth.middleware');
const projectRoutes = express.Router();

projectRoutes.get('/getProject', adminAccessMiddleware, admin.getProject);
projectRoutes.post('/createProject', admin.createProject);
projectRoutes.post('/createTasks', admin.createTasks);
projectRoutes.post('/updateTask', admin.updateTask);

module.exports = projectRoutes;