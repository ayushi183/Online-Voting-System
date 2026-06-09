/**
 * User Dashboard Component
 * Renders voter information and lists open elections.
 * Includes interactive mock ballot submit workflow communicating with Axios api client.
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ClipboardList, CheckCircle, Clock, AlertTriangle, ChevronRight, Vote, Receipt, AlertCircle } from 'lucide-react';
import API from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-hot-toast';

const UserDashboard = () => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [elections, setElections] = useState([]);
  const [loadingElections, setLoadingElections] = useState(true);
  const [selectedElection, setSelectedElection] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState('');
  const [hasVotedMap, setHasVotedMap] = useState({});
  const [submissionReceipt, setSubmissionReceipt] = useState(null);
  const [castingVote, setCastingVote] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  // Fetch elections from mock API
  useEffect(() => {
    if (!user) return;

    const fetchElections = async () => {
      try {
        setLoadingElections(true);
        // Ping express backend base API status and fetch mock elections
        const response = await API.get('/elections');
        setElections(response.data.data);

        // Fetch voting status for each election
        const statusMap = {};
        for (const elec of response.data.data) {
          try {
            const statusRes = await API.get(`/votes/status/${elec._id}`);
            statusMap[elec._id] = statusRes.data.hasVoted;
          } catch (err) {
            statusMap[elec._id] = false;
          }
        }
        setHasVotedMap(statusMap);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoadingElections(false);
      }
    };

    fetchElections();
  }, [user]);

  const handleOpenBallot = (election) => {
    if (hasVotedMap[election._id]) {
      toast.error('You have already cast your ballot for this election!');
      return;
    }
    setSelectedElection(election);
    setSelectedCandidate('');
    setSubmissionReceipt(null);
  };

  const handleCastVote = async () => {
    if (!selectedCandidate) {
      toast.error('Please select a candidate to submit your vote!');
      return;
    }

    try {
      setCastingVote(true);
      const response = await API.post('/votes', {
        electionId: selectedElection._id,
        candidateId: selectedCandidate
      });

      // Update local voted map
      setHasVotedMap(prev => ({
        ...prev,
        [selectedElection._id]: true
      }));

      setSubmissionReceipt(response.data.data);
      toast.success('Your vote has been cast successfully!');
    } catch (error) {
      console.error('Error casting vote:', error);
    } finally {
      setCastingVote(false);
    }
  };

  // Mock candidates list for the selected election
  const mockCandidates = [
    { id: 'cand-1', name: 'Alex Rivera', party: 'Innovation & Tech Party' },
    { id: 'cand-2', name: 'Sarah Chen', party: 'Student Action Alliance' },
    { id: 'cand-3', name: 'Marcus Brody', party: 'Independent Voice' }
  ];

  if (!user) return null;

  return (
    <div className="space-y-10">

      {/* 1. DASHBOARD HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit text-white">Voter Dashboard</h1>
          <p className="text-sm text-gray-400">
            Welcome back. Monitor and cast your votes in active elections.
          </p>
        </div>

        {/* Voter Profile Panel */}
        <div className="glass-panel px-6 py-4 rounded-2xl flex items-center space-x-4 border border-white/5 bg-blue-950/20 max-w-sm">
          <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-400 shrink-0">
            <User size={20} />
          </div>
          <div className="text-xs">
            <p className="font-bold text-white leading-normal">{user.name}</p>
            <p className="text-gray-400 mt-0.5">{user.email}</p>
            <p className="text-[10px] text-blue-400 mt-1 font-semibold tracking-wider uppercase">ID: VOT-98765432</p>
          </div>
        </div>
      </div>

      {/* 2. MAIN LAYOUT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Elections List (Col-span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center space-x-2">
            <ClipboardList size={18} className="text-blue-400" />
            <h2 className="text-xl font-bold font-outfit text-white">Available Elections</h2>
          </div>

          {loadingElections ? (
            <LoadingSpinner fullPage={false} />
          ) : elections.length === 0 ? (
            <div className="glass-panel p-12 text-center rounded-2xl border border-dashed border-white/10">
              <AlertCircle size={36} className="text-gray-500 mx-auto mb-3" />
              <p className="text-sm text-gray-400">No active or upcoming elections found.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {elections.map((elec) => {
                const voted = hasVotedMap[elec._id];
                return (
                  <motion.div
                    key={elec._id}
                    layoutId={elec._id}
                    className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-white/10 transition-all"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        {elec.status === 'active' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            Active
                          </span>
                        )}
                        {elec.status === 'completed' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-500/10 text-gray-400 border border-gray-500/20">
                            Completed
                          </span>
                        )}
                        {elec.status === 'upcoming' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            Upcoming
                          </span>
                        )}
                        {voted && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                            Voted
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-white text-base md:text-lg font-outfit">{elec.title}</h3>
                      <p className="text-xs text-gray-400 line-clamp-1">{elec.description}</p>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[11px] text-gray-400">
                        <span className="flex items-center">
                          <Clock size={12} className="mr-1" />
                          Ends: {new Date(elec.endDate).toLocaleDateString()}
                        </span>
                        <span>•</span>
                        <span>Votes Cast: {elec.totalVotesCast}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleOpenBallot(elec)}
                      disabled={elec.status !== 'active' || voted}
                      className={`w-full md:w-auto flex items-center justify-center space-x-1 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${voted
                          ? 'bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 cursor-not-allowed'
                          : elec.status !== 'active'
                            ? 'bg-gray-800/40 border border-white/5 text-gray-400 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-500 text-white'
                        }`}
                    >
                      {voted ? (
                        <>
                          <CheckCircle size={14} className="mr-1" />
                          <span>Ballot Cast</span>
                        </>
                      ) : elec.status !== 'active' ? (
                        <span>Closed</span>
                      ) : (
                        <>
                          <span>Open Ballot</span>
                          <ChevronRight size={14} />
                        </>
                      )}
                    </button>

                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Interactive Ballot Drawer (Col-span 1) */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {!selectedElection ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-panel p-8 text-center rounded-2xl border border-white/5 h-full flex flex-col items-center justify-center min-h-[300px]"
              >
                <Vote size={48} className="text-blue-500/30 mb-4 animate-bounce" />
                <h3 className="font-bold text-white text-base font-outfit">Ballot Preview</h3>
                <p className="text-xs text-gray-400 max-w-[200px] mx-auto mt-2">
                  Select an active election from the list to cast your secure ballot.
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-panel p-6 md:p-8 rounded-2xl border border-blue-500/20 bg-blue-950/10 space-y-6"
              >
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-white text-base font-outfit line-clamp-2">
                    {selectedElection.title}
                  </h3>
                  <button
                    onClick={() => setSelectedElection(null)}
                    className="text-xs text-gray-400 hover:text-white"
                  >
                    Clear
                  </button>
                </div>

                <hr className="border-white/5" />

                {castingVote ? (
                  <LoadingSpinner fullPage={false} />
                ) : submissionReceipt ? (
                  /* SECURE RECEIPT VIEW */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4 text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 mx-auto">
                      <Receipt size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm font-outfit">Cryptographic Receipt</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">Your ballot has been digitally signed</p>
                    </div>

                    <div className="bg-gray-950 p-4 rounded-xl text-left font-mono text-[11px] text-emerald-400 border border-white/5 select-all space-y-1">
                      <p className="text-gray-500 font-sans font-semibold text-[10px] uppercase">Receipt No:</p>
                      <p className="font-bold">{submissionReceipt.receiptNumber}</p>
                      <p className="text-gray-500 font-sans font-semibold text-[10px] uppercase mt-2">Timestamp:</p>
                      <p>{new Date(submissionReceipt.votedAt).toLocaleString()}</p>
                    </div>

                    <div className="flex items-center space-x-1.5 p-3 rounded-lg bg-emerald-500/5 text-[10px] text-emerald-400/90 text-left leading-normal border border-emerald-500/10">
                      <CheckCircle size={14} className="shrink-0 text-emerald-400" />
                      <span>This receipt verifies that your vote was properly counted in the ledger.</span>
                    </div>

                    <button
                      onClick={() => setSelectedElection(null)}
                      className="w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-xs font-semibold"
                    >
                      Close Receipt
                    </button>
                  </motion.div>
                ) : (
                  /* SELECT CANDIDATE VIEW */
                  <div className="space-y-5">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block">
                      Select Candidate:
                    </span>

                    <div className="space-y-3">
                      {mockCandidates.map((cand) => (
                        <label
                          key={cand.id}
                          className={`flex items-start space-x-3 p-4 rounded-xl border transition-all cursor-pointer ${selectedCandidate === cand.id
                              ? 'bg-blue-600/15 border-blue-500 text-white'
                              : 'bg-gray-900/40 border-white/5 text-gray-300 hover:bg-gray-900/60'
                            }`}
                        >
                          <input
                            type="radio"
                            name="candidate"
                            value={cand.id}
                            checked={selectedCandidate === cand.id}
                            onChange={() => setSelectedCandidate(cand.id)}
                            className="mt-0.5 text-blue-600 focus:ring-blue-500 bg-gray-900"
                          />
                          <div className="text-xs">
                            <p className="font-bold">{cand.name}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">{cand.party}</p>
                          </div>
                        </label>
                      ))}
                    </div>

                    <div className="flex items-start space-x-2 text-[10px] text-amber-300/80 leading-normal p-3 rounded-lg bg-amber-500/5 border border-amber-500/10">
                      <AlertTriangle size={16} className="text-amber-400 shrink-0 mt-0.5" />
                      <span>Warning: Once submitted, ballots are locked. You cannot change your vote.</span>
                    </div>

                    <button
                      onClick={handleCastVote}
                      className="w-full flex items-center justify-center space-x-1.5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 cursor-pointer"
                    >
                      <Vote size={14} />
                      <span>Submit Secure Ballot</span>
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
};

export default UserDashboard;
