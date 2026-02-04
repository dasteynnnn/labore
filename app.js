'use strict';
require('dotenv').config()

const express = require('express')
const app = express();

const loaders = require('./loaders')
const routes = require('./routes')

Promise.all([loaders.init(express, app), routes.init(app)]).then(result => {
    const appName = process.env.APP_NAME || 'NODE'
    const port = process.env.PORT || 3221
    console.log(`[${appName}] Configuration loaded : ${JSON.stringify(Object.assign({}, ...result))}`)

    app.listen(port, () => {
        console.log(`[${appName}] Listening in port : ${port}`)
    })
}).catch(e => {
    console.log(e)
})

module.exports = app