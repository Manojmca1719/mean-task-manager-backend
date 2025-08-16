const mongoose = require('mongoose');

const ListSchema = mongoose.Schema({
    listTitle: {
        type:String,
        required:true,
        minlength:1,
        trim:true
    },
    _taskId: {
        type: mongoose.Types.ObjectId,
        required: true
    }
})

module.exports = mongoose.model('List',ListSchema);
