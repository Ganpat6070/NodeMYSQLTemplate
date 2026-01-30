const users = require("../model/user.model");
const Joi = require('joi');

module.exports = {
    getUsers: async (req, res) => {
        try {
            console.log('reaching.............', req.user);
            const result = await users.getUsers();
            console.log('result............', result);
            return result
        } catch (error) {
            console.log('errro...............', error)
        }
    },

    login: async (req, res) => {
        const schema = Joi.object({
            email: Joi.string().email().min(2).max(50).required(),
            password: Joi.string().min(2).max(50).required(),
        })
        try {
            const { value, error } = schema.validate(req.body);
            if (error) return res.json({ success: 0, msg: error.details[0].message });

            const result = await users.userLogin(value);
            console.log('result............', result);
            return res.json(result)
        } catch (error) {
            console.log('errro...............', error)
            return res.json({ success: 0, msg: error.message || 'Internal server error' })
        }
    },

    createUser: async (req, res) => {
        const schema = Joi.object({
            userName: Joi.string().min(2).max(50).required(),
            email: Joi.string().email().min(2).max(50).required(),
            password: Joi.string().min(2).max(50).required(),
            role: Joi.valid(1, 2), // 1=admin, 2=employee
        })
        try {
            const { value, error } = schema.validate(req.body);
            if (error) return res.json({ success: 0, msg: error.details[0].message });

            const result = await users.createUser(value);
            console.log('result............', result);
            return res.json(result)
        } catch (error) {
            console.log('errro...............', error)
            return res.json({ success: 0, msg: error.message || 'Internal server error' })
        }
    },
}