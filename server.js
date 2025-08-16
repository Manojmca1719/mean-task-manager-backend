const express = require('express');
const app = express();

const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(()=> {console.log("MongoDB Connected Successfully")})
.catch(err => console.error(err));


// Routes
const TaskRoutes = require('./routes/taskRoutes');
const ListRoutes = require('./routes/listRoutes');
app.use('/task',TaskRoutes);
app.use('/task',ListRoutes);

app.listen(process.env.PORT,(req,res)=>{
    console.log("Server Running Successfully On Port",process.env.PORT)
})
