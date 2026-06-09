const express = require('express');
const router = express.Router();
const { getElections, getElectionResults, createElection } = require('../controllers/electionController');
const { protect, admin } = require('../middleware/auth');

// Route mapping for /api/elections
// GET list of elections - protected (requires token)
router.get('/', protect, getElections);

// GET live results of a specific election - public (anyone can view live results)
router.get('/:id/results', getElectionResults);

// POST create a new election - admin only
router.post('/', protect, admin, createElection);

module.exports = router;
