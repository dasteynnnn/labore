'use strict';

const APP = 'AI'

const Groq = require('groq-sdk');
const OpenAI = require('openai');

// function aiController(req, res) {
//     this.req = req;
//     this.res = res;
// }

// aiController.prototype.openai = async function (cb) {
//     const openai = new OpenAI({
//         apiKey: process.env.OPENAI_API_KEY,
//     })

//     // Extracting user's message from the prompt
//     const message = this.req.body.message;

//     // Calling openAI API 
//     const chatCompletion = await openai.chat.completions.create({
//         model: 'gpt-3.5-turbo',
//         messages: [{ role: 'user', content: message }],
//     })

//     return cb(null, chatCompletion.choices[0].message);
// }

// aiController.prototype.groq = async function () {
//     const groq = new Groq({
//         apiKey: process.env.GROQ_API_KEY,
//     })

//     const message = this.req.body.message;

//     const params = Groq.Chat.CompletionCreateParams = {
//         messages: [{ role: 'user', content: message }],
//         model: 'openai/gpt-oss-20b',
//     };

//     const chatCompletion = Groq.Chat.ChatCompletion = await groq.chat.completions.create(params);

//     console.log(`refid : ${this.req.refId}`)

//     return (null, {
//         status: "Success",
//         data: chatCompletion.choices[0].message.content
//     })
// }

const aiController = {
    openai: async (req, res, next) => {
        const ENDPOINT = 'AI-OPENAI'
        Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] body`, req.body)

        try {
            const openai = new OpenAI({
                apiKey: process.env.OPENAI_API_KEY,
            })

            // Extracting user's message from the prompt
            const message = req.body.message;

            // Calling openAI API 
            const chatCompletion = await openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: message }],
            })

            Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] response`, chatCompletion)
            return {
                status: "Success",
                data: chatCompletion.choices[0].message
            }
        } catch (e) {
            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, e)
            throw e
        }
    },
    groq: async (req, res, next) => {
        const ENDPOINT = 'AI-GROQ'
        Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] body`, req.body)

        try {
            const groq = new Groq({
                apiKey: process.env.GROQ_API_KEY,
            })

            const message = req.body.message;

            const params = Groq.Chat.CompletionCreateParams = {
                messages: [{ role: 'user', content: message }],
                model: 'openai/gpt-oss-20b',
            };

            const chatCompletion = Groq.Chat.ChatCompletion = await groq.chat.completions.create(params);

            Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] response`, chatCompletion)
            return {
                status: "Success",
                data: chatCompletion.choices[0].message.content
            }
        } catch (e) {
            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, e)
            throw e
        }
    }
}

module.exports = aiController