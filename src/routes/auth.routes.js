const express = require('express')
const {registerController,loginController,logoutController} = require('../controllers/auth.controller')

const route = express.Router()

route.post('/register',registerController)
route.post('/login',loginController)
route.post('/logout',logoutController)

module.exports = route