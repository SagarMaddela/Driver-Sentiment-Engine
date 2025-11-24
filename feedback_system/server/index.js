import express from "express"
import mongoose from "mongoose"
import dotenv from 'dotenv'
import authrouter from './routes/auth.router.js'
import cookieParser from "cookie-parser"
import router from "./routes/feedback.router.js"
import cors from "cors"
dotenv.config()
const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({credentials: true, origin: "http://localhost:5173"}))
app.use("/api",authrouter)
app.use('/api',router)
mongoose.connect(process.env.MONGO_URL).then(()=>{console.log("db connected")}).catch((err)=>{console.log(err)})
const port = process.env.PORT
app.listen(port,()=>{console.log(`port listening on ${port}`)})