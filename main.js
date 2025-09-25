import express from 'express'
import cors from 'cors'
import connectDB from './lib/db.js';
import routetask from './routes/task.route.js'

const app=express();
const port=5000;

//connect frontend
app.use(cors());

//data understanding
app.use(express.json());

//connect mongodb
connectDB();

//checking get 
app.get('/',(req,res)=>{
    res.send("hello ishwarya");
})

//router from route folder
app.use('/task',routetask)

app.listen(port,()=>{
    console.log(`server is running successfully on ${port}`);
})