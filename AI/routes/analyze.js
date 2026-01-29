const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const analyzeController = require('../controllers/analyzeController');

// POST route voor code analyse
router.post('/analyze', upload.single('codefile'), analyzeController.analyzeCode);

// GET route voor report ophalen
router.get('/report/:id', analyzeController.getReport);

// GET route voor alle reports
router.get('/reports', analyzeController.getAllReports);

module.exports = router;