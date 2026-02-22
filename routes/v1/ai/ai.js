'use strict';

const aiController = require('./aiController')
const multer = require('multer');

const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            return cb(null, "data")
        },
        filename: (req, file, cb) => {
            const fileExtension = file.originalname.split('.')[1]
            const fileName = "sample." + fileExtension
            return cb(null, fileName)
        }
    }),
})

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
        },
        {
            method: 'POST',
            path: '/rag',
            auth: false,
            handler: async (req, res, next) => {
                try {
                    await aiController.ragUpload(req, res, next);
                } catch (error) {
                    throw error
                }
            }
        }
    ]
}

module.exports = router