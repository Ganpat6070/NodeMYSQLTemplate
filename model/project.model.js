const db = require("../config/db");
const moment = require('moment')

module.exports = {
    getProject: async (req, res) => {
        return await db.getResults('select * from projectmaster')
    },

    getProjectByIdOrName: async (projectName, projectId) => {
        let sql = `select projectid, projectname from projectmaster where isdeleted=0`;
        const params = [];
        if (projectId) {
            sql += ` AND projectid = ?`
            params.push(projectId)
        } else {
            sql += ` AND lower(projectname) = lower(?)`
            params.push(projectName)
        }
        const resp = await db.getResults(sql, params)
        return resp;
    },

    getTaskByIdOrName: async (taskName, taskId) => {
        let sql = `select taskid, taskName from taskmaster where isdeleted=0`;
        const params = [];
        if (taskId) {
            sql += ` AND taskid = ?`
            params.push(taskId)
        } else {
            sql += ` AND lower(taskname) = lower(?)`
            params.push(taskName)
        }
        const resp = await db.getResults(sql, params)
        return resp;
    },

    createProject: async (data) => {
        const projectObj = {
            ...data,
            createdDate: moment().format('YYYY-MM-DD H:M:s')
        }
        console.log(projectObj);
        const resp = await db.insert('projectmaster', projectObj)
        console.log('resp.........', resp);
        if (!resp.insertId) return { success: 0, msg: 'Failed to Insert' }
        return { success: 1, msg: 'Project inserted successfully' }
    },

    createTasks: async (data) => {
        const projectObj = {
            ...data,
            createdDate: moment().format('YYYY-MM-DD H:M:s')
        }
        console.log(projectObj);
        const resp = await db.insert('taskmaster', projectObj)
        console.log('resp.........', resp);
        if (!resp.insertId) return { success: 0, msg: 'Failed to Insert' }
        return { success: 1, msg: 'Project inserted successfully' }
    },

    updateTask: async (data) => {
        const userObj = {
            status: data.status,
            priority: data.priority,
        }
        const resp = await db.update('taskmaster', userObj, { userid: data.userid, taskid: data.taskid })
        console.log('resp.............', resp);
        if (!resp.affectedRows) return { success: 0, msg: 'Failed to Update' }
        return { success: 1, msg: 'Task Update successfully' }
    },
}