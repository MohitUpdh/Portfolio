const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const Contact = require("./models/Contact");
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
console.log("Mongo Connected");
})
.catch((err) => {
console.log(err);
});
app.post("/contact", async (req,res)=>{

    try{
    
    const data =
    await Contact.create(
    req.body
    );
    
    res.json({
    success:true,
    data
    });
    
    }
    
    catch(err){
    
    console.log(err);
    
    res.status(500).json({
    success:false
    });
    
    }
    
    });
app.get("/", (req, res) => {
res.send("Backend Running");
});

app.listen(process.env.PORT || 5000, () => {
console.log("Server Started");
});