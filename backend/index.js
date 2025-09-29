import express from "express";

import cors from "cors";
import dotenv from "dotenv";
import employeeRoutes from "./routes/employeeRoutes.js";
import DbConnect from "./config/db.js";

dotenv.config()

const app = express();

app.use(cors({
    origin:"http://localhost:5173",
     credentials: true
}));


app.use(express.json());



DbConnect();

app.use("/api",employeeRoutes)

app.listen(process.env.PORT,()=>{
    console.log(`Servr is lostening to ${process.env.PORT}`)
})