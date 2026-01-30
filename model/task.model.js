const db = require("../config/db");
const moment = require('moment')

module.exports = {
    getProject: async (req, res) => {
        return await db.getResults('select * from projectmaster')
    },

    createProject: async (data) => {
        const projectObj = {
            ...data,
            createdDate: moment().format('YYYY-MM-DD H:M:s')
        }
        console.log(projectObj);
        const resp = await db.insert('projectmaster', projectObj)
        console.log('resp.........',resp);
        if (!resp.insertId) return { success: 0, msg: 'Failed to Insert' }
        return { success: 1, msg: 'Project inserted successfully' }
    }
}