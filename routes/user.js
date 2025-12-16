const express = require('express');
const {handlUserSignup, handlUserlogin } = require("../controllers/user");
const router = express.Router();

router.post('/', handlUserSignup);
router.post('/login', handlUserlogin);

module.exports = router;
