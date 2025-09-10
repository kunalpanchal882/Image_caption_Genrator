const mongoose = require('mongoose')

const authUserSchema = new mongoose.Schema({
    username:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    }
})

const authUserModel = mongoose.model('authUser',authUserSchema,'authUsers')

module.exports = authUserModel