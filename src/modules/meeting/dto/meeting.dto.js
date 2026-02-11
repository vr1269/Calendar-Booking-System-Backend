const Joi = require('joi');

const createMeetingSchema = Joi.object({
    userId: Joi.number().integer().required(),
    title: Joi.string().required(),
    description: Joi.string().allow('', null),
    startTime: Joi.date().iso().required(),
    endTime: Joi.date().iso().min(Joi.ref('startTime')).required().messages({
        'date.min': 'endTime must be greater than startTime'
    })
});

const updateMeetingSchema = Joi.object({
    title: Joi.string(),
    description: Joi.string().allow('', null),
    startTime: Joi.date().iso(),
    endTime: Joi.date().iso().min(Joi.ref('startTime'))
}).min(1);

module.exports = {
    createMeetingSchema,
    updateMeetingSchema
};
