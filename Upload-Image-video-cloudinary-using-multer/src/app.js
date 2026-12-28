import express from 'express';
import dotenv from 'dotenv';
import uploadRoutes from './routes/uploadRoutes.js';
import connectDb from './db/connect.js';



dotenv.config()

const app = express();
const PORT = process.env.PORT
app.use(express.json())


app.use("/api/uploads" , uploadRoutes)

app.listen(PORT , () => {
    console.log(`Server is listening on port ${PORT}`);
    connectDb()
})