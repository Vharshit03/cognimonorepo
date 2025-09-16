const mongoose = require('mongoose')
const {Schema} =  mongoose

const userSchema = new Schema({
    firstName:{
        type:String,
        required:true,
        minLength:5,
        maxLength:25
    },
    lastName:{
        type:String
    },
    emailId:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        imutable:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

const User = mongoose.model('user',userSchema)

module.exports = User