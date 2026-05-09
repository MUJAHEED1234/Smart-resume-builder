import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="glass-card p-6 bg-gradient-to-r from-primary-500/5 to-accent-500/5">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">⚙️ Settings</h1>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile */}
      <div className="glass-card p-5">
        <h3 className="section-title mb-4"><span>👤</span>Profile</h3>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-2xl font-bold">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</div>
          <div>
            <p className="font-semibold text-surface-800 dark:text-surface-200">{user?.name}</p>
            <p className="text-sm text-surface-500">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className="glass-card p-5">
        <h3 className="section-title mb-4"><span>🎨</span>Appearance</h3>
        <div className="flex items-center justify-between p-3 rounded-xl bg-surface-50 dark:bg-surface-800/30">
          <div>
            <p className="font-medium text-surface-700 dark:text-surface-300">Dark Mode</p>
            <p className="text-xs text-surface-500">Toggle dark/light theme</p>
          </div>
          <button onClick={toggleTheme} className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${isDark ? 'bg-primary-500' : 'bg-surface-300'}`}>
            <div className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${isDark ? 'translate-x-7' : 'translate-x-0.5'}`} />
          </button>
        </div>
      </div>

      {/* About */}
      <div className="glass-card p-5">
        <h3 className="section-title mb-4"><span>ℹ️</span>About</h3>
        <div className="space-y-2 text-sm text-surface-600 dark:text-surface-400">
          <p><strong>ResumeAI</strong> — Smart Resume Builder with Job Matching</p>
          <p>Version 1.0.0</p>
          <p>Built with React, Node.js, MongoDB, and ❤️</p>
        </div>
      </div>
    </div>
  );
}
