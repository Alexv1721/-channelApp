const express = require('express');
const router = express.Router();
const verifyUser=require('../middleware/verifyuser')
const { createUser, loginUser,user,join,delch } = require('./user.contoller');
router.post('/signup',createUser);
router.post('/login', loginUser);
router.get('/user',user)

router.post('/join',verifyUser,join)

module.exports = router;
