/**
 * Election Controller
 * Contains mock endpoints for listing elections and checking live election results.
 */

// Mock data representing database records
const mockElections = [
  {
    _id: 'elec-001',
    title: 'National Student Council President Election 2026',
    description: 'Annual election for the leadership of the student union body.',
    startDate: '2026-05-25T09:00:00.000Z',
    endDate: '2026-06-05T18:00:00.000Z',
    status: 'active',
    totalVotesCast: 1450,
  },
  {
    _id: 'elec-002',
    title: 'Technology Club Lead Election',
    description: 'Select the new developer club representative.',
    startDate: '2026-05-20T08:00:00.000Z',
    endDate: '2026-05-28T17:00:00.000Z',
    status: 'completed',
    totalVotesCast: 320,
  },
  {
    _id: 'elec-003',
    title: 'Sports Committee Coordinator Election',
    description: 'Vote to select the new sports events coordinator.',
    startDate: '2026-06-01T09:00:00.000Z',
    endDate: '2026-06-07T18:00:00.000Z',
    status: 'upcoming',
    totalVotesCast: 0,
  }
];

const mockResults = {
  electionId: 'elec-001',
  electionTitle: 'National Student Council President Election 2026',
  totalVotes: 1450,
  lastUpdated: new Date().toISOString(),
  candidates: [
    {
      candidateId: 'cand-1',
      name: 'Alex Rivera',
      party: 'Innovation & Tech Party',
      votes: 620,
      percentage: 42.7,
      color: '#3B82F6' // Blue
    },
    {
      candidateId: 'cand-2',
      name: 'Sarah Chen',
      party: 'Student Action Alliance',
      votes: 510,
      percentage: 35.2,
      color: '#10B981' // Green
    },
    {
      candidateId: 'cand-3',
      name: 'Marcus Brody',
      party: 'Independent Voice',
      votes: 320,
      percentage: 22.1,
      color: '#F59E0B' // Orange
    }
  ]
};

// @desc    Get all elections
// @route   GET /api/elections
// @access  Protected
const getElections = async (req, res, next) => {
  try {
    res.status(200).json({
      status: 'success',
      count: mockElections.length,
      data: mockElections
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get live results for a specific election
// @route   GET /api/elections/:id/results
// @access  Public
const getElectionResults = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // We serve the mockResults for any id parameter for mock testing
    res.status(200).json({
      status: 'success',
      data: {
        ...mockResults,
        electionId: id
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new election (Admin only)
// @route   POST /api/elections
// @access  Private/Admin
const createElection = async (req, res, next) => {
  try {
    const { title, description, startDate, endDate } = req.body;

    if (!title || !startDate || !endDate) {
      res.status(400);
      throw new Error('Please include election title, start date, and end date');
    }

    const newElection = {
      _id: `elec-00${mockElections.length + 1}`,
      title,
      description,
      startDate,
      endDate,
      status: 'upcoming',
      totalVotesCast: 0
    };

    res.status(201).json({
      status: 'success',
      message: 'Election created successfully (Mock API)',
      data: newElection
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getElections,
  getElectionResults,
  createElection
};
