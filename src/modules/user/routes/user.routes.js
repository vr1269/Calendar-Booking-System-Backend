const express = require('express');
const userController = require('../controller/user.controller');
const validate = require('../../../middlewares/validate');
const { createUserSchema } = require('../dto/user.dto');

const router = express.Router();

router.post('/', validate(createUserSchema), userController.createUser);
router.get('/:id', userController.getUser);

module.exports = router;
