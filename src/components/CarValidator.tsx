import Joi from "joi";

export const CarValidator = Joi.object({
    brand: Joi.string().min(2).max(50).required().messages({
        "string.empty": "Brand is required",
        "string.min": "Brand must be at least 2 chars"
    }),
    price: Joi.number().min(1).required().messages({
        "number.base": "Price must be a number",
        "number.min": "Price must be positive"
    }),
    year: Joi.number().integer().min(1900).max(new Date().getFullYear() + 1).required().messages({
        "number.base": "Year must be a number",
        "number.min": "Year is too old",
        "number.max": "Year cannot be in the future"
    }),
});