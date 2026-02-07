
'use strict';

const { save, update } = require('./usersSchema')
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
                    await usersController.list(req, res, next)
                } catch (error) {
                    throw error
                }
            }
        },
        {
            method: 'POST',
            path: '/register',
            auth: false,
            validation: save,
            handler: async (req, res, next) => {
                try {
                    await usersController.register(req, res, next)
                } catch (error) {
                    throw error
                }
            }
        },
        {
            method: 'PATCH',
            path: '/update',
            auth: true,
            validation: update,
            handler: async (req, res, next) => {
                try {
                    await usersController.update(req, res, next);
                } catch (error) {
                    throw error
                }
            }
        },
        {
            method: 'PATCH',
            path: '/delete',
            auth: true,
            handler: async (req, res, next) => {
                try {
                    await usersController.delete(req, res, next);
                } catch (error) {
                    throw error
                }
            }
        }
    ]
}

module.exports = router