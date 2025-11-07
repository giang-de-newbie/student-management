const Joi = require("joi");

const createSchema = Joi.object({
  firstName: Joi.string().min(1).max(100).required(),
  lastName: Joi.string().min(1).max(100).required(),
  email: Joi.string().email().required(),
  dob: Joi.date().iso().required(),
  grade: Joi.string().max(50).optional(),
});

const updateSchema = Joi.object({
  firstName: Joi.string().min(1).max(100).optional(),
  lastName: Joi.string().min(1).max(100).optional(),
  email: Joi.string().email().optional(),
  dob: Joi.date().iso().optional(),
  grade: Joi.string().max(50).optional(),
  isActive: Joi.boolean().optional(),
});

const validateCreate = (req, res, next) => {
  const { error } = createSchema.validate(req.body);
  if (error)
    return res
      .status(400)
      .json({ ok: false, message: error.details[0].message });
  next();
};

const validateUpdate = (req, res, next) => {
  const { error } = updateSchema.validate(req.body);
  if (error)
    return res
      .status(400)
      .json({ ok: false, message: error.details[0].message });
  next();
};

module.exports = { validateCreate, validateUpdate };
