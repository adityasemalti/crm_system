import Joi from 'joi';

export const customerCreateSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().optional().allow(''),
  phone: Joi.string().optional().allow(''),
  company: Joi.string().optional().allow('')
});

export const leadCreateSchema = Joi.object({
  title: Joi.string().min(2).required(),
  description: Joi.string().optional().allow(''),
  status: Joi.string().valid('New','Contacted','Qualified','Converted','Lost').optional(),
  value: Joi.number().min(0).optional()
});
