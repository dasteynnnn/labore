const APP = 'LOGIN'

const axios = require('axios')
const argon2 = require('argon2')

const loginServices = require('./loginServices')

module.exports = {
    login: async (req, res, next) => {
        const ENDPOINT = 'LOGIN'
        Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] body`)

        try {
            const body = req.body

            const username = body.username
            const password = body.password

            const query = "SELECT username, password, first_name, middle_name, last_name, mobile_no, role FROM users where username = $1 AND status = 'Active'"
            const params = [username]

            await rdsPostgre.query(query, params, async (err, result) => {
                if (err) {
                    Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, err)
                    return res.status(500).json({ status: 'Failed', message: err })
                }
                if (!result.rowCount) {
                    Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, 'Invalid username')
                    return res.status(400).json({ status: 'Failed', message: 'Invalid username' })
                }
                if (!result.rows[0].password || !result.rows[0].password.startsWith('$argon2')) {
                    Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, 'Data error')
                    return res.status(500).json({ status: 'Failed', message: 'Data error' })
                }

                if (await argon2.verify(result.rows[0].password, password)) {
                    Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] get token`)
                    // password match
                    const hostname = req.hostname
                    await axios.post(`http://${hostname}:${process.env.AUTH_PORT}/generate/token`, { username })
                        .then(function (response) {
                            console.log(`response : ${JSON.stringify(response.data)}`)
                            Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] response`, 'Login Success')
                            res.status(200).json({
                                status: 'Login Success',
                                tokens: response.data,
                                details: {
                                    username: result.rows[0].username,
                                    first_name: result.rows[0].first_name,
                                    middle_name: result.rows[0].middle_name,
                                    last_name: result.rows[0].last_name,
                                    email: result.rows[0].email,
                                    mobile_no: result.rows[0].mobile_no,
                                    role: result.rows[0].role
                                }
                            })
                        })
                        .catch(function (error) {
                            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, error)
                            return res.status(500).json({ status: 'Failed', message: error });
                        });
                } else {
                    Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, 'Invalid password')
                    // password did not match
                    return res.status(400).json({ status: 'Failed', message: 'Invalid password' });
                }
            })
        } catch (e) {
            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, e)
            throw e
        }
    },
    logout: (req, res, next) => {
        const ENDPOINT = 'LOGOUT'
        Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] body`, req.body)
    }
}