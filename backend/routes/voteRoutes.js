const express = require('express');
const router = express.Router();
const { castVote, checkVoteStatus } = require('../controllers/voteController');
const { protect } = require('../middleware/auth');

// Route mapping for /api/votes
// POST cast a vote - protected
router.post('/', protect, castVote);

// GET user voting status for an election - protected
router.get('/status/:electionId', protect, checkVoteStatus);

module.exports = router;
