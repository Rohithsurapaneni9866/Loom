const express = require('express');
const router = express.Router();
const parentController = require('../controllers/parentController');

// GET /api/parent/my-children — protected: must be a logged-in parent
router.get('/my-children', parentController.getMyChildren);

module.exports = router;
