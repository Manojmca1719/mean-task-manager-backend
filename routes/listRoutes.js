const express = require('express');
const router = express.Router();
const controller = require('../controllers/listController');

router.get('/:taskId/list', controller.getAllList);
router.post('/:taskId/list', controller.createNewList);
router.put('/:taskId/list/:listId', controller.updateList);
router.delete('/:taskId/list/:listId', controller.deleteList);

module.exports = router