import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./config/DB.js";
import routers from "./routes/routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cookieParser());


app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true, 
  })
);


const PORT = process.env.PORT 

app.use("/api",routers)


app.listen(PORT,()=>
{
    connectDB();
    console.log(`server is runing at ${PORT}`);
})