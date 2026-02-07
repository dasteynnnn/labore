const APP = 'USERS'
const argon2 = require('argon2')
const usersServices = require('./usersServices')

module.exports = {
    list: async (req, res, next) => {
        const ENDPOINT = 'USERS-LIST'
        Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] body`, req.body)

        try {
            const query = 'SELECT username, first_name, middle_name, last_name, email, mobile_no, status, role FROM USERS'
            const params = []
            await rdsPostgre.query(query, params, (err, result) => {
                if (err) {
                    Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, err)
                    return res.status(500).json({ status: 'Failed', message: err });
                }

                Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] response`, result.rows)
                return res.status(200).json({
                    status: "Success",
                    data: result.rows
                })
            })
        } catch (e) {
            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, e)
            throw e
        }
    },
    register: async (req, res, next) => {
        const ENDPOINT = 'USERS-REGISTER'
        Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] body`, req.body)

        try {
            const body = req.validatedBody

            const timeStamp = usersServices.getTimeStamp()

            let username = body.username
            let password = await argon2.hash(body.password)
            let first_name = body.first_name
            let middle_name = body.middle_name
            let last_name = body.last_name
            let email = body.email
            let mobile_no = body.mobile_no
            let status = 'Active'
            let role = body.role
            let updated_at = timeStamp
            let created_at = timeStamp

            const query = 'INSERT INTO users (username, password, first_name, middle_name, last_name, email, mobile_no, status, role, updated_at, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)'
            const params = [
                username,
                password,
                first_name,
                middle_name,
                last_name,
                email,
                mobile_no,
                status,
                role,
                updated_at,
                created_at
            ]

            await rdsPostgre.query(query, params, async (err, result) => {
                if (err) {
                    const errorMesssage = err.code == 23505 ? 'username already taken' : err.code == 23502 ? err.column + ' is required' : 'Registeration Failed'
                    Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, errorMesssage)
                    return res.status(500).json({ status: 'Failed', error: { message: errorMesssage } });
                }

                Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] response`, "Register Successful")
                return res.status(200).json({
                    status: "Register Successful"
                })
            })
        } catch (err) {
            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, e)
            throw e
        }

    },
    update: (req, res, next) => {
        const ENDPOINT = 'USERS-UPDATE'
        Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] body`, req.body)

        try {
            res.send('update')
        } catch (e) {
            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, e)
            throw e
        }

    },
    delete: (req, res, next) => {
        const ENDPOINT = 'USERS-DELETE'
        Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] body`, req.body)

        try {
            const body = req.body

            const timeStamp = usersServices.getTimeStamp()

            const id = body.id
            const username = body.username
            const updated_at = timeStamp

            const query = `UPDATE users SET updated_at = $1, status = 'Inactive' WHERE id = $2 AND username = $3`
            const params = [updated_at, id, username]

            rdsPostgre.query(query, params, (err, result) => {
                if (err) {
                    Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, err)
                    return res.status(500).json({ status: 'Failed', message: err });
                }

                Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] response`, "User Delete Successful")
                return {
                    status: "User Delete Successful"
                }
            })
        } catch (e) {
            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, e)
            throw e
        }
    }
}