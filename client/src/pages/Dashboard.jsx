import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const res = await api.get('/resumes');
        setResumes(res.data);
      } catch (err) {
        console.error('Failed to fetch resumes:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  const createNewResume = async () => {
    try {
      const res = await api.post('/resumes', { title: 'New Resume' });
      navigate(`/builder?id=${res.data._id}`);
    } catch (err) {
      console.error('Failed to create resume:', err);
    }
  };

  const deleteResume = async (id) => {
    if (!confirm('Delete this resume?')) return;
    try {
      await api.delete(`/resumes/${id}`);
      setResumes(prev => prev.filter(r => r._id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div className="glass-card p-6 bg-gradient-to-r from-primary-500/5 to-accent-500/5">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋</h1>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Build your perfect resume and find matching jobs.</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-xl">📄</div>
            <div><p className="text-2xl font-bold text-surface-900 dark:text-white">{resumes.length}</p><p className="text-xs text-surface-500">Resumes</p></div>
          </div>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-xl">📈</div>
            <div><p className="text-2xl font-bold text-surface-900 dark:text-white">{resumes.length > 0 ? Math.max(...resumes.map(r => r.atsScore || 0)) : 0}</p><p className="text-xs text-surface-500">Best ATS Score</p></div>
          </div>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-50 dark:bg-accent-900/30 flex items-center justify-center text-xl">🎯</div>
            <div><p className="text-2xl font-bold text-surface-900 dark:text-white">3</p><p className="text-xs text-surface-500">Templates</p></div>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button onClick={createNewResume} className="glass-card p-5 text-left hover:shadow-card-hover transition-all group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">+</div>
            <div><p className="font-semibold text-surface-800 dark:text-surface-200">Create New Resume</p><p className="text-xs text-surface-500">Start from scratch</p></div>
          </div>
        </button>
        <button onClick={() => navigate('/jobs')} className="glass-card p-5 text-left hover:shadow-card-hover transition-all group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">🎯</div>
            <div><p className="font-semibold text-surface-800 dark:text-surface-200">Job Matching</p><p className="text-xs text-surface-500">Match your skills to jobs</p></div>
          </div>
        </button>
      </div>

      {/* Resumes list */}
      <div>
        <h2 className="section-title mb-4"><span>📁</span>Your Resumes</h2>
        {loading ? (
          <div className="glass-card p-10 text-center"><div className="animate-pulse-soft text-surface-400">Loading...</div></div>
        ) : resumes.length === 0 ? (
          <div className="glass-card p-10 text-center">
            <p className="text-3xl mb-2">📄</p>
            <p className="text-surface-500">No resumes yet. Create your first one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumes.map(r => (
              <div key={r._id} className="glass-card p-5 hover:shadow-card-hover transition-all group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-surface-800 dark:text-surface-200">{r.title}</h3>
                    <p className="text-xs text-surface-400 mt-0.5">Updated {new Date(r.updatedAt).toLocaleDateString()}</p>
                  </div>
                  <span className="badge-primary">{r.template}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex-1 bg-surface-200 dark:bg-surface-700 rounded-full h-2">
                    <div className={`h-2 rounded-full ${r.atsScore >= 70 ? 'bg-emerald-500' : r.atsScore >= 40 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${r.atsScore || 0}%` }} />
                  </div>
                  <span className="text-xs font-medium text-surface-500">{r.atsScore || 0}%</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => navigate(`/builder?id=${r._id}`)} className="btn-primary text-xs flex-1 py-2">Edit</button>
                  <button onClick={() => deleteResume(r._id)} className="btn-danger text-xs py-2">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
