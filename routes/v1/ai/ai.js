'use strict';

const aiController = require('./aiController')

const router = {
    basepath: '/ai',
    endpoints: [
        {
            method: 'POST',
            path: '/openai/converse',
            auth: true,
            handler: async (req, res, next) => {
                try {
                    const result = await aiController.openai(req, res, next);
                    res.status(200).json(result);
                } catch (error) {
                    res.status(500).json({
                        message: error.message
                    });
                }
            }
        },
        {
            method: 'POST',
            path: '/groq/converse',
            auth: true,
            handler: async (req, res, next) => {
                try {
                    const result = await aiController.groq(req, res, next);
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