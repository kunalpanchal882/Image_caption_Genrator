const express = require('express')
const connectDb = require('./db/db')
const cookieParser = require('cookie-parser')

/*routes */
const authRoute = require('./routes/auth.routes')
const postRoute = require('./routes/post.route')

const app = express()
connectDb()

/*middleware */
app.use(express.json())
app.use(cookieParser())

/*Use Routes */
app.use('/auth',authRoute)
app.use('/post',postRoute)

module.exports = app