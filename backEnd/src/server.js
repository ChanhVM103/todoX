import express from  'express'
import { connectDB } from './routes/config/db.js';
import router from './routes/taskRouters.js';
import dotenv from "dotenv"

dotenv.config()

const PORT =process.env.PORT || 5001
const app= express()

 connectDB()

app.use("/api/task",router)

app.listen(PORT,()=>{
  console.log("server dg hoat dong tren 5001");
})


 