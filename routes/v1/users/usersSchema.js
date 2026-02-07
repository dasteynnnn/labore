const Joi = require('joi')

const save = Joi.object({
    username: Joi.string()
        .required(),
    password: Joi.string()
        .required(),
    first_name: Joi.string()
        .required(),
    middle_name: Joi.string(),
    last_name: Joi.string()
        .required(),
    email: Joi.string()
        .email()
        .required(),
    mobile_no: Joi.number()
        .integer(),
    // status: Joi.string()
    //     .required(),
    role: Joi.string()
        .required()
    // created_at: Joi.string()
    //     .required(),
    // updated_at: Joi.string()
    //     .required()
})

const update = Joi.object({
    username: Joi.string()
        .optional(),
    password: Joi.string()
        .optional(),
    first_name: Joi.string()
        .optional(),
    middle_name: Joi.string()
        .optional(),
    last_name: Joi.string()
        .optional(),
    email: Joi.string()
        .email()
        .optional(),
    mobile_no: Joi.number()
        .integer()
        .optional(),
    // status: Joi.string()
    //     .optional(),
    role: Joi.string()
        .optional()
    // created_at: Joi.string()
    //     .optional(),
    // updated_at: Joi.string()
    //     .optional()
})

module.exports = { save, update }