import dotenv from "dotenv";
dotenv.config();

import { app } from "./src/app.js";
// import { connectDb } from "./src/config/db.js";
import connectDB from './src/db/connectDB.js';

// connect database
await connectDB();

// export express app
export default app;
