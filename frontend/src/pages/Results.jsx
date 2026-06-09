/**
 * Live Results Component
 * Retrieves mock election candidates vote tallies from Axios API client.
 * Features an election cycle dropdown selector, and visual progress bar charts
 * representing vote percentages.
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, RefreshCw, Users, HelpCircle, Trophy } from 'lucide-react';
import API from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Results = () => {
  const [elections, setElections] = useState([]);
  const [selectedElectionId, setSelectedElectionId] = useState('');
  const [resultsData, setResultsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch elections list on mount
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const response = await API.get('/elections');
        setElections(response.data.data);
        
        // Default to the first election if available
        if (response.data.data.length > 0) {
          setSelectedElectionId(response.data.data[0]._id);
        }
      } catch (error) {
        console.error('Error fetching elections in results:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  // Fetch results whenever selection changes
  const fetchResults = async (electionId, isManualRefresh = false) => {
    if (!electionId) return;
    try {
      if (isManualRefresh) setRefreshing(true);
      else setLoading(true);

      const response = await API.get(`/elections/${electionId}/results`);
      setResultsData(response.data.data);
    } catch (error) {
      console.error('Error fetching results data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchResults(selectedElectionId);
  }, [selectedElectionId]);

  const handleRefresh = () => {
    fetchResults(selectedElectionId, true);
  };

  if (loading) {
    return <LoadingSpinner fullPage={false} />;
  }

  // Find selected election details
  const activeElectionDetails = elections.find(e => e._id === selectedElectionId);

  // Determine candidate with most votes for display styling
  const leadingCandidateId = resultsData?.candidates?.reduce((prev, current) => 
    (prev.votes > current.votes) ? prev : current
  )?.candidateId;

  return (
    <div className="space-y-10">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold font-outfit text-white flex items-center space-x-2">
            <BarChart3 size={28} className="text-blue-500 mr-2" />
            <span>Live Election Results</span>
          </h1>
          <p className="text-sm text-gray-400">
            Real-time counting ledger updates for active and archived voting events.
          </p>
        </div>

        {/* Election Selector and Refresh Button */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <select
            value={selectedElectionId}
            onChange={(e) => setSelectedElectionId(e.target.value)}
            className="flex-grow md:flex-initial px-4 py-2.5 rounded-xl text-xs glass-input pr-10"
          >
            {elections.map((elec) => (
              <option key={elec._id} value={elec._id} className="bg-gray-900 text-white text-xs">
                {elec.title}
              </option>
            ))}
          </select>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 rounded-xl transition-all cursor-pointer flex items-center justify-center shrink-0"
            title="Refresh Tally"
          >
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* RESULTS DISPLAY */}
      {resultsData && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Main Visual Progress Chart (Col-span 2) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/5 space-y-8">
              
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-bold text-white text-base md:text-lg font-outfit">Tally Distribution</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Real-time percentage count</p>
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-gray-300">
                  <Users size={16} className="text-blue-400" />
                  <span>Total votes cast: <strong>{resultsData.totalVotes}</strong></span>
                </div>
              </div>

              {/* Candidates Progress Bars */}
              <div className="space-y-6">
                {resultsData.candidates.map((cand) => {
                  const isLeader = cand.candidateId === leadingCandidateId;
                  return (
                    <div key={cand.candidateId} className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <div className="flex items-center space-x-2">
                          <span className="text-white font-bold">{cand.name}</span>
                          <span className="text-gray-400 font-normal">({cand.party})</span>
                          {isLeader && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[8px] bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold uppercase">
                              <Trophy size={8} className="mr-0.5" /> Leading
                            </span>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="text-blue-400">{cand.votes} votes</span>
                          <span className="text-gray-500 ml-2">({cand.percentage}%)</span>
                        </div>
                      </div>

                      {/* Bar Container */}
                      <div className="w-full h-4 bg-gray-950 rounded-full overflow-hidden border border-white/5 p-[1px]">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: cand.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${cand.percentage}%` }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Quick Metrics & Ledger Overview (Col-span 1) */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Metadata Summary */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-blue-950/5 space-y-4">
              <h3 className="font-bold text-white text-sm font-outfit">Tally Details</h3>
              <hr className="border-white/5" />
              
              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">Election Status</span>
                  <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
                    {activeElectionDetails?.status || 'Active'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Archived Ledger IP</span>
                  <span className="font-mono text-gray-300">127.0.0.1</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-gray-400 font-sans">SHA256 Signature</span>
                  <span className="text-indigo-400 truncate max-w-[120px]" title="0x7f83a129dcfb1836">
                    0x7f83a129dcfb1836
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Last Synced</span>
                  <span className="text-gray-300">
                    {new Date(resultsData.lastUpdated).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}
                  </span>
                </div>
              </div>
            </div>

            {/* General Info Alert */}
            <div className="p-5 rounded-2xl bg-indigo-950/20 border border-indigo-500/10 text-xs text-indigo-300 leading-relaxed flex items-start space-x-2">
              <HelpCircle size={20} className="text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">How live tallies are recorded</p>
                <p className="mt-1">
                  Once a voter submits their ballot, the ledger calculates the sum in real-time. 
                  Zero-knowledge validation is applied to protect anonymity.
                </p>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Results;
