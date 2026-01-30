const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    port: '3306',
    user: 'root',
    password: '',
    database: 'nodetest'
});

db.connect((err, result, field) => {
    if (err) throw Error(`Connection error ${err}`);
    else console.log(`Connected with id ${db.threadId}`)
})

module.exports = {
    getResults: (sql, params = []) => {
        return new Promise(async (resolve, reject) => {
            db.query(sql, params, (err, result) => {
                if (err) reject('Error while query execution', err);
                resolve(result);
            });
        })
    },
    insert: (table, data) => {
        return new Promise(async (resolve, reject) => {
            db.query(`INSERT INTO ?? SET ?`, [table, data], (err, result) => {
                if (err) reject(`Error while query execution - ${err}`);
                resolve(result);
            });
        })
    },
    update: (table, data, condition) => {
        return new Promise(async (resolve, reject) => {
            db.query(`UPDATE ?? SET ? WHERE ?`, [table, data, condition], (err, result) => {
                if (err) reject(`Error while query execution - ${err}`);
                resolve(result);
            });
        })
    }
}