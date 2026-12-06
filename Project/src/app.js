import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// body parser middleware
app.use(express.json());

app.use("/api/users" , userRoutes)


app.listen(PORT , () => {
    console.log(`Server Is Listening on Port ${PORT}`);
    
})