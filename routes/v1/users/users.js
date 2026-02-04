
'use strict';

const usersController = require('./usersController')

const router = {
    basepath: '/users',
    endpoints: [
        {
            method: 'GET',
            path: '/',
            auth: true,
            handler: async (req, res, next) => {
                try {
                    await usersController.list(req, res, next).then(result => {
                        console.log(`result : ${result}`)
                        res.status(200).json(result);
                    });
                } catch (error) {
                    res.status(500).json({
                        message: error.message
                    });
                }
            }
        },
        {
            method: 'POST',
            path: '/register',
            auth: false,
            handler: async (req, res, next) => {
                try {
                    const result = await usersController.register(req, res, next);
                    res.status(200).json(result);
                } catch (error) {
                    res.status(500).json({
                        message: error.message
                    });
                }
            }
        },
        {
            method: 'PATCH',
            path: '/update',
            auth: true,
            handler: async (req, res, next) => {
                try {
                    const result = await usersController.update(req, res, next);
                    res.status(200).json(result);
                } catch (error) {
                    res.status(500).json({
                        message: error.message
                    });
                }
            }
        },
        {
            method: 'PATCH',
            path: '/delete',
            auth: true,
            handler: async (req, res, next) => {
                try {
                    const result = await usersController.delete(req, res, next);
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