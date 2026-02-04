const { randomUUID } = require('crypto')
const Logger = require('../services/logger')

const jwt = require('jsonwebtoken')


let refreshTokens = []

function generateAccesstoken(payload) {
    return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: process.env.AUTH_DURATION })
}

const loader = {
    init: (express, app) => {
        return new Promise((resolve, reject) => {
            try {
                Promise.all([
                    app.use(express.json()),
                    app.use((req, res, next) => {
                        const RFID = randomUUID();
                        req.RFID = RFID;
                        Logger('info', `[REQUEST][RFID:${RFID}]`)
                        next();
                    }),
                    app.post('/generate/token', (req, res) => {
                        const username = req.body.username
                        const payload = {
                            name: username
                        }
                        const accessToken = generateAccesstoken(payload)
                        const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET)
                        refreshTokens.push(refreshToken)
                        Logger('info', `[REQUEST][RFID:${req.RFID}] response`, { accessToken, refreshToken })
                        res.json({ accessToken, refreshToken })
                    }),
                    app.post('/token', (req, res) => {
                        const refreshToken = req.body.token
                        if (refreshToken == null) {
                            Logger('error', `[REQUEST][RFID:${req.RFID}] Missing refresh token`)
                            return res.sendStatus(401)
                        }
                        if (!refreshTokens.includes(refreshToken)) {
                            Logger('error', `[REQUEST][RFID:${req.RFID}] Invalid refresh token`, { accessToken, refreshToken })
                            return res.sendStatus(403)
                        }
                        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
                            if (err) {
                                Logger('error', `[REQUEST][RFID:${req.RFID}] response`, { accessToken, refreshToken })
                                return res.sendStatus(403)
                            }
                            const accessToken = generateAccesstoken({ name: user.name })
                            Logger('info', `[REQUEST][RFID:${req.RFID}] response`, { accessToken })
                            res.json({ accessToken })
                        })
                    }),
                    app.delete('/token', (req, res) => {
                        refreshTokens = refreshTokens.filter(token => token !== req.body.token)
                        Logger('info', `[REQUEST][RFID:${req.RFID}] success`)
                        res.sendStatus(204)
                    })
                ]).then(result => {
                    resolve({
                        EXPRESS: true
                    })
                })
            } catch (e) {
                reject(e)
            }
        })
    }
}

module.exports = loader