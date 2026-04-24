const express=require("express")
const dotenv=require("dotenv");
dotenv.config();
const cors=require("cors")
const app=express()

app.use(cors())
app.use(express.json())

app.get("/",(req,res)=>{
    res.send("Backend is running successfully");
})

app.get("/api",(req,res)=>{
    res.json({
        message:"Hello from Backend!",
    })
})

const PORT=process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log("Server running successfully");
})