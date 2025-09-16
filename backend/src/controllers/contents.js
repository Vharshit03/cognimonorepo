const Content = require("../model/content")


const Createitem = async (req,res)=>{

   try {
        const user = req.results;
        const item = req.body;
        
        item.userId = user._id;
            
        const content = await Content.create(item);
        
        res.status(201).send("Content created successfully");
    } 
    catch(err) 
    {
        console.error("Error creating content:", err); // Better error logging
        res.status(400).send("Error: " + err.message);
    }
}

const getContent = async (req,res)=>{

    try {
        const {_id} = req.results

        const data = await Content.find({userId:_id})
        res.send(data);
    } 
    catch (err) {
         console.error(err);
        res.send("Error:"+err)
    }{

    }
}

module.exports = {Createitem,getContent}