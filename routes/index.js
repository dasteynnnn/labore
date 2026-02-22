const fs = require('fs')

const auth = require('../services/auth')
const validation = require('../services/validation')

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
                const middlewares = []
                let security = 'PUBLIC'
                let _validation = ''
                let _upload = ''

                if (endpoint.auth) {
                    security = 'SECURED'
                    middlewares.push(auth.authenticateToken)
                }
                if (endpoint.validation) {
                    _validation = '[SCHEMA-VALIDATION]'
                    middlewares.push(validation.validate(basePath + endpoint.path, endpoint.validation))
                }
                if(endpoint.upload) {
                    _upload = '[UPLOAD]'
                    middlewares.push(endpoint.upload.single('single'))
                }

                app[endpoint.method.toLowerCase()](basePath + endpoint.path, ...middlewares, endpoint.handler)

                console.log(`[${security}]${_validation} Endpoint created: [${endpoint.method}] ${basePath}${endpoint.path}`)
            })
        } catch (e) {
            console.log(e)
        }
    }
}

module.exports = loader