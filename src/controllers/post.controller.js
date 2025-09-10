const createCaption = require('../services/ai.service')
const uploadImage = require('../services/store.service')
const postModel = require('../models/post.model')

async function postController(req,res) {
    const file = req.file

    const base64Image = Buffer.from(file.buffer).toString('base64')

    const imageCaption =await createCaption(base64Image);

    const imageUrl = await uploadImage(file)

    console.log(imageUrl.url);

    const user = await postModel.create({
        image:imageUrl.url,
        caption:imageCaption
    })

    res.status(201).json({
        message:"data save successfully",
        user
    })
    
}

module.exports = postController