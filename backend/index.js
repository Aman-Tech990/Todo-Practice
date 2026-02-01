import express from "express";
import dotenv from "dotenv";
import connectDB from "./database/connectDB.js";
import cookieParser from "cookie-parser";

// dotenv config
if (process.env.NODE_ENV != "production") {
    dotenv.config({});
}

// App Definition
const app = express();
const port = process.env.PORT || 3005;

// DB Connection
connectDB();

// Default Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// APIs


// App Entry Point
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});