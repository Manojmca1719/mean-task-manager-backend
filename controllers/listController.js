const List = require('../models/list')

exports.getAllList = async (req, res) => {
    const Lists = await List.find({
        _taskId: req.params.taskId
    })
    res.send(Lists)
}

exports.createNewList = async (req, res) => {
    const newList = new List({
        listTitle: req.body.listTitle,
        _taskId: req.params.taskId
    })
    const saved = await newList.save();
    res.status(201).json(saved);
}

exports.updateList = async (req, res) => {
    const updatedList = await List.findByIdAndUpdate({
        _id: req.params.listId,
        _taskId: req.params.taskId,
    }, {$set: req.body},{ new: true });
        res.status(200).json(updatedList);
}

exports.deleteList = async (req, res) => {
    await List.findByIdAndDelete({
        _id: req.params.listId,
        _taskId: req.params.taskId,
    }).then((removeList) => {
        res.json({ message: "List Deleted" });
    });
}