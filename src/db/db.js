const mongoose = require('mongoose')

async function connectDb(){
    try {
        await mongoose.connect(process.env.MONGOOSE_URL)
        console.log("connect to db");
        
    } catch (error) {
        console.log(`can't connect to db`,error);
    }
}

module.exports = connectDb