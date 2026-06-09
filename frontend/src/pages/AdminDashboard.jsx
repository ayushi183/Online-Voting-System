/**
 * Admin Dashboard Component
 * Restricts access to Admin roles.
 * Integrates an election creation form posting to Axios API client,
 * alongside mock system audit trail monitors.
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Plus, ShieldAlert, BarChart3, ClipboardList, Clock, AlertTriangle, ShieldCheck, Database } from 'lucide-react';
import API from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-hot-toast';

const AdminDashboard = () => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: ''
  });

  // Access Control check
  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.role !== 'admin') {
      toast.error('Access Denied: Admin credentials required!');
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Fetch elections list
  const fetchElections = async () => {
    try {
      setLoading(true);
      const response = await API.get('/elections');
      setElections(response.data.data);
    } catch (error) {
      console.error('Error fetching admin election list:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchElections();
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateElection = async (e) => {
    e.preventDefault();
    const { title, description, startDate, endDate } = formData;

    if (!title || !startDate || !endDate) {
      toast.error('Please enter all required fields.');
      return;
    }

    try {
      setCreating(true);
      const response = await API.post('/elections', {
        title,
        description,
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString()
      });

      toast.success('Election created successfully!');
      
      // Update local state list
      setElections(prev => [response.data.data, ...prev]);

      // Reset form
      setFormData({
        title: '',
        description: '',
        startDate: '',
        endDate: ''
      });
    } catch (error) {
      console.error('Error creating election:', error);
    } finally {
      setCreating(false);
    }
  };

  // Mock System Logs for audit demonstration
  const mockSystemLogs = [
    { time: '10:45:12 AM', event: 'Database connection verified (MongoDB Live)', type: 'info' },
    { time: '10:30:05 AM', event: 'System admin session token authorized', type: 'security' },
    { time: '09:12:45 AM', event: 'Nightly cryptographic checksum validated successfully', type: 'success' },
    { time: '08:00:00 AM', event: 'Election "Technology Club Lead" closed automatically', type: 'warning' }
  ];

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="space-y-10">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit text-white flex items-center space-x-2">
            <ShieldAlert size={28} className="text-blue-500 mr-2" />
            <span>Admin Control Panel</span>
          </h1>
          <p className="text-sm text-gray-400">
            Create new election cycles, configure voter registrations, and monitor logs.
          </p>
        </div>
      </div>

      {/* DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* CREATE ELECTION FORM (Col-span 1) */}
        <div className="lg:col-span-1">
          <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 space-y-6">
            <div className="flex items-center space-x-2">
              <Plus size={18} className="text-blue-400" />
              <h3 className="font-bold text-white text-base font-outfit">Launch New Election</h3>
            </div>
            
            <hr className="border-white/5" />

            <form onSubmit={handleCreateElection} className="space-y-4">
              {/* Title */}
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-gray-300 uppercase block">Election Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Science Lead 2026"
                  className="w-full px-4 py-2.5 rounded-xl text-xs glass-input"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-gray-300 uppercase block">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Summarize the election purpose..."
                  className="w-full px-4 py-2.5 rounded-xl text-xs glass-input min-h-[80px]"
                  rows="3"
                />
              </div>

              {/* Start Date */}
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-gray-300 uppercase block">Start Date/Time</label>
                <input
                  type="datetime-local"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl text-xs glass-input text-gray-300"
                  required
                />
              </div>

              {/* End Date */}
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-gray-300 uppercase block">End Date/Time</label>
                <input
                  type="datetime-local"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl text-xs glass-input text-gray-300"
                  required
                />
              </div>

              {creating ? (
                <LoadingSpinner fullPage={false} />
              ) : (
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-blue-500/20 cursor-pointer mt-4"
                >
                  Publish Election
                </button>
              )}
            </form>
          </div>
        </div>

        {/* ACTIVE ELECTION LIST & LOGS (Col-span 2) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* List Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <ClipboardList size={18} className="text-blue-400" />
              <h3 className="font-bold text-white text-lg font-outfit">Active Ballots Ledger</h3>
            </div>

            {loading ? (
              <LoadingSpinner fullPage={false} />
            ) : (
              <div className="space-y-3">
                {elections.map((elec) => (
                  <div
                    key={elec._id}
                    className="glass-panel p-5 rounded-2xl border border-white/5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-white text-sm font-outfit">{elec.title}</h4>
                      <p className="text-[10px] text-gray-400 mt-1 flex items-center">
                        <Clock size={12} className="mr-1" />
                        Ends: {new Date(elec.endDate).toLocaleDateString()} at {new Date(elec.endDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-blue-400">{elec.totalVotesCast || 0}</p>
                      <p className="text-[9px] uppercase tracking-wider text-gray-400 mt-0.5">Votes cast</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Audit Logs Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Database size={18} className="text-indigo-400" />
                <h3 className="font-bold text-white text-lg font-outfit">System Integrity Logs</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase">
                Audit Active
              </span>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-3 font-mono text-[10px]">
              {mockSystemLogs.map((log, index) => (
                <div key={index} className="flex items-start justify-between border-b border-white/5 pb-2.5 last:border-0 last:pb-0">
                  <div className="flex items-start space-x-2">
                    <span className="text-gray-500">{log.time}</span>
                    <span className={
                      log.type === 'security' ? 'text-indigo-400' :
                      log.type === 'warning' ? 'text-amber-400' :
                      log.type === 'success' ? 'text-emerald-400' : 'text-blue-400'
                    }>
                      [{log.type.toUpperCase()}]
                    </span>
                    <span className="text-gray-300 leading-normal">{log.event}</span>
                  </div>
                  <ShieldCheck size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
