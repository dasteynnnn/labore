'use strict';

const loginController = require('./loginController')

const router = {
    basepath: '/login',
    endpoints: [
        {
            method: 'POST',
            path: '/',
            auth: false,
            handler: async (req, res, next) => {
                try {
                    // Promise.all([loginController.login(req, res, next)]).then(result => {
                    //     console.log(`result : ${result}`)
                    //     // res.status(200).json(Object.assign({}, ...result));
                    // })
                    const result = await loginController.login(req, res, next);
                    console.log(`result : ${result}`)
                    // res.status(200).json(result);
                } catch (error) {
                    res.status(500).json({
                        message: error.message
                    });
                }
            }
        },
        {
            method: 'POST',
            path: '/logout',
            auth: false,
            handler: async (req, res, next) => {
                try {
                    const result = await loginController.logout(req, res, next);
                    res.status(200).json(result);
                } catch (error) {
                    res.status(500).json({
                        message: error.message
                    });
                }
            }
        }
    ]
}

module.exports = router

