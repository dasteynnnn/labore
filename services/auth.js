const APP = 'AUTH-MIDDLEWARE'
const jwt = require('jsonwebtoken')

module.exports = {
    authenticateToken: (req, res, next) => {
        const authHeader = req.headers['authorization']
        const token = authHeader && authHeader.split(' ')[1]
        if (token == null) {
            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}] Invalid Token`)
            return res.sendStatus(401)
        }
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
            if (err) {
                Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}] Expired Token`)
                return res.sendStatus(403)
            }
            Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}] Valid Token`)
            req.user = user
            next()
        })
    }
}

// const jwt = require('jsonwebtoken')

// function auth(req, res, next) {
//     this.req = req
//     this.res = res
// }

// auth.prototype.authenticateToken = (cb, result) => {
//     console.log(this.req)
//     const authHeader = this.req.headers['authorization']
//     const token = authHeader && authHeader.split(' ')[1]
//     if (token == null) return cb(true, {})
//     jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
//         if (err) return cb(err, {})
//         this.req.user = user
//         return cb(null, true)
//     })
// }

// module.exports = auth