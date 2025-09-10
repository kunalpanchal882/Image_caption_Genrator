const express = require('express')
const postController = require('../controllers/post.controller')
const postMiddleware = require('../middlewares/post.middleware')
const multer = require('multer')
const route = express.Router()

const upload = multer({storage:multer.memoryStorage()})

route.post('/',postMiddleware,upload.single("image"),postController)

module.exports = route