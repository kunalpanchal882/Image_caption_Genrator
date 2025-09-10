const jwt = require('jsonwebtoken')
const authUserModel = require('../models/auth.model')


async function postMiddleware(req,res,next) {
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"unauthorise user"
        })
    }

    try {

        const decode = await jwt.verify(token,process.env.JWT_SECRET)

        const user = await authUserModel.findOne({
            _id:decode.id
        })

        req.user = user

        next()

    } catch (error) {
        res.status(400).json({
            message:"somthing went wrong in middleware",
            error
        })
    }

}

module.exports = postMiddleware