'use strict';
require('dotenv').config();

const express = require('express');
const app = express();

const loader = require('./authLoaders');

Promise.all([loader.init(express, app)]).then(result => {
    const appName = process.env.AUTH_APP_NAME || 'NODE'
    const port = process.env.AUTH_PORT || 3422
    console.log(`[${appName}] Authentication Configuration loaded : ${JSON.stringify(Object.assign({}, ...result))}`)
    app.listen(port, () => {
        console.log(`[${appName}] Auth Server Listening in port : ${port}`)
    })
}).catch(e => {
    console.log(e)
});