const express = require("express");
const mongoose = require("mongoose");
const bodyParser= require("body-parser");
const dotenv =require("dotenv");
const route = require("./routes/userRoute.js");

const app=express();
app.use(bodyParser.json());
dotenv.config();

const PORT=process.env.PORT||7000;
const MONGOURL=process.env.MONGO_URL;

mongoose 
        .connect(MONGOURL)
        .then(()=>{
            console.log("THE DB IS CONNECTED SUCCESFULLY.")
            app.listen(PORT,()=>{ console.log(`THE SERVER IS RUNNING IN: ${PORT}`)
            });
        })
        .catch((error)=> console.log(error));

app.use("/api",route);