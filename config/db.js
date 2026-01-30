const mysql = require('mysql2');
const db = mysql.createConnection({
    host: '192.168.120.236',
    port: 3306, user: 'aitl',
    password: 'aitl@123',
    database: 'offlinebillberry',
    connectionLimit: 1,
    connectTimeout: 500
});
db.connect((err, result, field) => {
    if (err) throw new Error('Failed to connect with db')
    else console.log('Connected with thread ID : ', db.threadId);
})
module.exports = {
    getResults: (sql, params = []) => {
        new Promise((resolve, reject) => {
            db.query(sql, params, (err, result) => {
                if (err) return reject('Error while query execution')
                resolve(result)
            })
        })
    },
    insert: (table, data) => {
        return new Promise((resolve, reject) => {
            db.query('INSERT INTO ?? SET ?', [table, data], (err, result) => {
                if (err) return reject('Error while insert')
                resolve(result)
            })
        })
    },
    update: (table, data, condition = {}) => {
        return new Promise((resolve, reject) => {
            const whereKeys = Object.keys(condition);
            const whereClause = whereKeys.map(key => `${mysql.escapeId(key)} = ?`).join(' AND ');
            const whereValues = Object.values(condition);
            db.query(`UPDATE ?? SET ? WHERE ${whereClause}`, [table, data, ...whereValues], (err, result) => {
                if (err) return reject(err)
                resolve(result)
            })
        })
    }
}