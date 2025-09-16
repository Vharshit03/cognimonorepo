const mongoose = require('mongoose')
const {Schema} = mongoose

const ContentSchema = new Schema({
    userId :{
        type:Schema.Types.ObjectId,
        ref:'user',
        required:true
    },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    url:{
      type:String,
      required:true
    },
    tags:{
        type:[String]
    }
},{
    timestamps:true
})

const Content = mongoose.model('content',ContentSchema)

module.exports = Content
