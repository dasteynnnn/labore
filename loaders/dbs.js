const postgreSQL = require('../services/postgreSQL')

const dbs = {
    init: (express, app) => {
        return new Promise(async (resolve, reject) => {
            try {
                if (process.env.SKIP_POSTGRES != 'TRUE') {
                    await postgreSQL.connect().then(result => {
                        console.log(`[POSTGRESQL] Connected to database`)
                    }).catch(e => {
                        reject(e)
                    })
                }
                resolve({ DB: true })
            } catch (e) {
                reject(e)
            }
        })
    }
}

module.exports = dbs