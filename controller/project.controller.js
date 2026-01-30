const Joi = require('joi')
const project = require("../model/project.model");

module.exports = {
    getProject: async (req, res) => {
        try {
            console.log('reaching.............', req.user);
            const result = await project.getProject();
            console.log('result............', result);
            return res.json({ success: 1, msg: 'SUCCESS', data: result })
        } catch (error) {
            console.log('errro...............', error)
            res.json({ success: 0, msg: 'Server side error' })
        }
    },

    createProject: async (req, res) => {
        const schema = Joi.object({
            projectName: Joi.string().min(2).max(50).required(),
            description: Joi.string().min(2).max(250).required(),
            status: Joi.valid(1, 2).required(), // 1=active,2=completed
        })
        try {
            const { value, error } = schema.validate(req.body)
            if (error) return res.json({ success: 0, msg: error.details[0].message })

            const validateProject = await project.getProjectByIdOrName(value.projectName, 0);
            if (validateProject.length) return res.json({ success: 0, msg: 'Duplicate project name not allowed' })

            const result = await project.createProject(value);
            return res.json(result)
        } catch (error) {
            console.log('errro...............', error)
            res.json({ success: 0, msg: 'Server side error' })
        }
    },

    createTasks: async (req, res) => {
        const schema = Joi.object({
            taskname: Joi.string().min(1).max(50).required(),
            projectid: Joi.number().min(1).required(),
            userid: Joi.number().min(1).required(),
            status: Joi.valid(1, 2, 3).required(), // 1=low,2=medium,3=high
            priority: Joi.valid(1, 2).required(),
            duedate: Joi.string().regex(/^\d{4}-\d{2}-\d{2}$/).required()
        })
        try {
            const { value, error } = schema.validate(req.body)
            if (error) return res.json({ success: 0, msg: error.details[0].message })

            const validateTask = await project.getTaskByIdOrName(value.taskname, 0);
            if (validateTask.length) return res.json({ success: 0, msg: 'Duplicate task name not allowed' })

            const result = await project.createTasks(value);
            return res.json(result)
        } catch (error) {
            console.log('errro...............', error)
            res.json({ success: 0, msg: 'Server side error' })
        }
    },

    updateTask: async (req, res) => {
        const schema = Joi.object({
            userid: Joi.number().min(1).required(),
            taskid: Joi.number().min(1).required(),
            status: Joi.valid(1, 2, 3).required(), // 1=low,2=medium,3=high
            priority: Joi.valid(1, 2).required()
        })
        try {
            const { value, error } = schema.validate(req.body)
            if (error) return res.json({ success: 0, msg: error.details[0].message })

            console.log('user...........', req.user);
            if (req.user.userid === value.userid) return res.json({ success: 0, msg: 'Only Assigned user can edit this tak' });
            const result = await project.updateTask(value);
            return res.json(result)
        } catch (error) {
            console.log('errro...............', error)
            res.json({ success: 0, msg: 'Server side error' })
        }
    },
}