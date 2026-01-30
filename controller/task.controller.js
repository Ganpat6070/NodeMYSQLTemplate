const Joi = require('joi')
const project = require("../model/project.model");

module.exports = {
    getProject: async (req, res) => {
        try {
            console.log('reaching.............', req.user);
            const result = await project.getProject();
            console.log('result............', result);
            return result
        } catch (error) {
            console.log('errro...............', error)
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

            const result = await project.createProject(value);
            return res.json(result)
        } catch (error) {
            console.log('errro...............', error)
        }
    },
    
}