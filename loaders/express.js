const { randomUUID } = require('crypto')
const Logger = require('../services/logger')
const postgre = require('../services/postgreSQL')

const loader = {
    init: (express, app) => {
        return new Promise((resolve, reject) => {
            Promise.all([
                app.use(express.json()),
                app.use(express.urlencoded({ extended: true })),
                global.Logger = Logger,
                global.rdsPostgre = postgre.connection,
                app.use((req, res, next) => {
                    const RFID = randomUUID();
                    req.RFID = RFID;
                    Logger('info', `[REQUEST][RFID:${RFID}] begin`)
                    next();
                })
            ]).then(result => {
                resolve({
                    EXPRESS: true
                })
            }).catch(e => {
                reject(e)
            })
        })
    }
}

module.exports = loader