import Joi from "joi";

export const UserValidator = Joi.object({
    username: Joi.string().pattern(/^[a-zA-Z0-9_]+$/).required().messages({
        'string.pattern.base': 'Нікнейм може містити лише літери, цифри та нижнє підкреслення',
        'string.min': 'Нікнейм має бути не менше 3 символів',
        'string.max': 'Нікнейм має бути не більше 30 символів',
    }),
    password: Joi.string().min(3).max(10).required().messages({
        "string.min":"password must be at least 3 characters long",
        "string.max":"password must be no longer than 10"
    }),
    age: Joi.number().min(1).max(100).required().messages({
        "number.min":"min age is 1",
        "number.max":"max age is 100",
    })
})