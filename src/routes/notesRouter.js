const express = require('express');
const router = express.Router();
const notesController = require('../controllers/notesControllers');

router.get('/', notesController.getAll);
router.get('/add', notesController.getAddForm);
router.post('/add', notesController.postAdd);
router.get('/edit/:id', notesController.getEditForm);
router.post('/edit/:id', notesController.postEdit);
router.post('/delete/:id', notesController.deleteNote);

module.exports = router;
