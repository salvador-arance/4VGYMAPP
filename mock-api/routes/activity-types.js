const express = require('express');
const { db } = require('../db');

const router = express.Router();

// GET /activity-types
router.get('/', (req, res) => {
  res.json(db.activityTypes);
});

module.exports = router;
