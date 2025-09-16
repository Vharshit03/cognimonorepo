const express = require('express')
const auth = require('../middleware/authUser')
const {Createitem,getContent} = require('../controllers/contents')

const contentRouter = express.Router()

//create 

contentRouter.post("/create",auth,Createitem)
//fetch
contentRouter.get("/items",auth,getContent)
// //update
// contentRouter.post("/:id",updateContent)
// //delete
// contentRouter.delete("/:id",deleteContent)


module.exports = contentRouter