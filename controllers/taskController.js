const Task = require('../models/task')

exports.getAllTask = async (req,res)=>{
    const Tasks = await Task.find();
    res.send(Tasks)
}

exports.createTask = async (req,res) => {
    const newTask = new Task({taskTitle : req.body.taskTitle});
    const saved = await newTask.save();
    res.status(201).json(saved);
}

exports.updateTask = async (req,res) => {
    const updateTask = await Task.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(updateTask);
}

exports.deleteTask = async (req,res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({message : "Task Deleted"});
}