/**
 * Vote Controller
 * Contains mock endpoints for casting votes and checking user vote status.
 */

// @desc    Cast a vote
// @route   POST /api/votes
// @access  Protected
const castVote = async (req, res, next) => {
  try {
    const { electionId, candidateId } = req.body;

    if (!electionId || !candidateId) {
      res.status(400);
      throw new Error('Please select an election and candidate to cast your vote');
    }

    // Mock successful vote casting
    res.status(201).json({
      status: 'success',
      message: 'Vote cast successfully! Thank you for participating.',
      data: {
        receiptNumber: `REC-${Math.floor(100000 + Math.random() * 900000)}`,
        electionId,
        candidateId,
        votedAt: new Date().toISOString(),
        voter: req.user ? req.user.id : 'anonymous'
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Check if user has voted in an election
// @route   GET /api/votes/status/:electionId
// @access  Protected
const checkVoteStatus = async (req, res, next) => {
  try {
    const { electionId } = req.params;

    // Mock response: say they haven't voted in Student council but have voted in tech lead
    const hasVoted = electionId === 'elec-002';

    res.status(200).json({
      status: 'success',
      electionId,
      hasVoted,
      votedAt: hasVoted ? '2026-05-21T14:35:10.000Z' : null
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  castVote,
  checkVoteStatus
};
