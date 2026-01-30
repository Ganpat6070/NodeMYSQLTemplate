const db = require("../config/db");
const moment = require('moment');
const bcrypt = require('bcrypt');
const { generateToken } = require("../utils/jwt.utils");
const SALT_ROUND = process.env.SALT_ROUND;

module.exports = {
    getUsers: async (req, res) => {
        return await db.getResults('select * from usermaster')
    },

    userLogin: async (data) => {
        const resp = await db.getResults(`select username, email, password, role from usermaster where isdeleted=0 and lower(email)=lower(?) limit 1`, [data.email])
        if (!resp.length) return { success: 0, msg: 'User not found' }

        const { password, ...safeData } = resp[0];
        const decodedPassword = await bcrypt.compare(data.password, password);
        console.log('decodedPassword...............', decodedPassword);
        if (!decodedPassword) return { success: 0, msg: 'Not Authorized' }

        const token = generateToken(safeData)
        console.log(token);
        return { success: 1, msg: 'SUCCESS', token }
    },

    createUser: async (data) => {
        console.log("data...........", data);
        const userObj = {
            ...data,
            createdDate: moment().format('YYYY-MM-DD H:M:s')
        }
        userObj.password = await bcrypt.hash(data.password, Number(SALT_ROUND) || 10);
        const resp = await db.insert('usermaster', userObj);
        if (!resp.insertId) return { success: 0, msg: "Failed to insert" }
        return { success: 1, msg: "User Inserted Successfully" }
    }
}