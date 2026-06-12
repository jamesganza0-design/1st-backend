import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import productRoutes from "./routes/productroutes.js";


dotenv.config();
const server=express();
const port=process.env.PORT
const MONGOURL=process.env.MONGO_URL

server.use(express.json())
server.use("/api/v1",productRoutes)

server.listen(port,()=>{
    console.log(`port is running on port ${port}`)
})
mongoose.connect(MONGOURL)
.then(()=>{
    console.log("server is connected successfully")
})
