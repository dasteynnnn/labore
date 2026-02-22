'use strict';

const APP = 'AI'

const Groq = require('groq-sdk');
const OpenAI = require('openai');

const { PDFLoader } = require("langchain/document_loaders/fs/pdf");
const { RecursiveCharacterTextSplitter } = require("langchain/text_splitter");
const { MemoryVectorStore } = require("langchain/vectorstores/memory");
const { PromptTemplate } = require("langchain/prompts");
const { OllamaEmbeddings } = require("langchain/embeddings/ollama");


const loadAndSplitTheDocs = async file_path => {
    const loader = new PDFLoader(file_path)
    const docs = await loader.load()

    const textSplitter = new RecursiveCharacterTextSplitter({
        chunkSize: 500,
        chunkOverlap: 0
    })
    const allSplits = await textSplitter.splitDocuments(docs)
    return allSplits
}

const vectorSaveAndSearch = async (splits, question) => {
    const embeddings = new OllamaEmbeddings({
        model: "nomic-embed-text",
    });
    const vectoreStore = await MemoryVectorStore.fromDocuments(splits, embeddings);
    
    const searches = await vectoreStore.similaritySearch(question);
    return searches
}

const generatePrompt = async (searches, question) => {
    let context = ''
    searches.forEach(search => {
        context = context + "\n\n" + search.pageContent
    });

    const prompt = PromptTemplate.fromTemplate(`
        Answer the question based only on the following context:
        
        {context}

        ------

        Answer the question based on the above context: {question}
    `)

    const formattedPrompt = await prompt.format({
        context,
        question
    })

    return formattedPrompt
}

const generateOutput = async prompt => {
    const groq = new Groq({
        apiKey: process.env.GROQ_API_KEY,
    })

    const params = Groq.Chat.CompletionCreateParams = {
        messages: [{ role: 'user', content: prompt }],
        model: 'openai/gpt-oss-20b',
    };

    const chatCompletion = Groq.Chat.ChatCompletion = await groq.chat.completions.create(params);

    return chatCompletion.choices[0].message.content
}

// const generateOutput = async prompt => {
//     const ollamaLlm = ChatOllama({
//         baseUrl: "http://localhost:11434",
//         model: "llama3.2:latest"
//     });

//     const response = await ollamaLlm.invoke(prompt);
//     return response;
// }

const aiController = {
    ragUpload: async (req, res, next) => {
        const ENDPOINT = 'RAG'
        Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] body`, req.body)

        try {

            // const file = req.file
            const question = req.body.question
            // if(!file) {
            //     let err = 'No file uploaded.'
            //     Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, err)
            //     return res.status(500).json({ status: 'Failed', message: err })
            // }
            const splits = await loadAndSplitTheDocs('./data/sample.pdf')
            const searches = await vectorSaveAndSearch(splits, question)
            const prompt = await generatePrompt(searches, question)
            const result = await generateOutput(prompt)

            Logger('info', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] response`, result.content)
            return res.status(200).json({
                status: "Success",
                data: result
            })
        } catch (e) {
            Logger('error', `[REQUEST][RFID:${req.RFID}][${APP}][${ENDPOINT}] error`, e)
            throw e
        }
    },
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