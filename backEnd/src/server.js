import express from  'express'
import { connectDB } from './routes/config/db.js';
import taskRoute from  "./routes/taskRouters.js"
import dotenv from "dotenv"
dotenv.config()

const PORT =process.env.PORT || 5001
 const app = express()
 app.use("api/task",taskRoute )
 connectDB()

app.use(express.json())

 app.use("/api/tasks",taskRoute)
 app.listen(PORT ,()=>{
  console.log(`Server hoat dong tren ${PORT}`);
  
 })

 