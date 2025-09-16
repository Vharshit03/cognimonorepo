const express = require("express")
const cookieParser = require("cookie-parser")
const main = require("./config/db")
const AuthRouter = require("./routes/userAuth")
const ContentRouter = require("./routes/contentItem")
const redisClient = require("./config/redis")
const cors = require('cors')

const app = express();
require('dotenv').config()

app.use(express.json())
app.use(cookieParser())

app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}))

app.use("/user",AuthRouter)
app.use("/data",ContentRouter)


const InitializeConnection = async function (){
 
  try{

    await Promise.all([main(),redisClient.connect()])
    console.log("redis and MongoDb connected")

    app.listen(process.env.PORT_NUMBER,()=>{
    console.log("listening at Port number:",process.env.PORT_NUMBER)
  })
 }
  catch(err){
    console.log("Error:"+err)
  }
}

InitializeConnection()
