const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    taskTitle:{
        type:String,
        required:true,
        minlength: 1,
        trim: true
    }
})

module.exports = mongoose.model('Task',taskSchema)