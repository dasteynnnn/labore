const fs = require('fs')

const auth = require('../services/auth')

const loader = {
    init: (app) => {
        return new Promise((resolve, reject) => {
            try {
                let paths = {}
                fs.readdirSync('./routes/').forEach(version => {
                    if (version.toUpperCase() !== 'INDEX.JS') {
                        fs.readdirSync(`./routes/${version}/`).forEach(module => {
                            let router = require(`./${version}/${module}/${module.replace('.js', '')}`)
                            let basePath = `/${version}${router.basepath}`
                            paths[basePath] = loader.registerRoute(app, router, basePath)
                        })
                    }
                })
                resolve({
                    ROUTES: true
                })
            } catch (e) {
                reject(e)
            }
        })
    },
    registerRoute: (app, router, basePath) => {
        try {
            router.endpoints.forEach(endpoint => {
                const security = endpoint.auth ? 'PRIVATE' : 'PUBLIC'
                if (endpoint.auth) {
                    app[endpoint.method.toLowerCase()](basePath + endpoint.path, auth.authenticateToken, endpoint.handler)
                } else {
                    app[endpoint.method.toLowerCase()](basePath + endpoint.path, endpoint.handler)
                }
                console.log(`[${security}] Endpoint created: [${endpoint.method}] ${basePath}${endpoint.path}`)
            })
        } catch (e) {
            console.log(e)
        }
    }
}

module.exports = loader