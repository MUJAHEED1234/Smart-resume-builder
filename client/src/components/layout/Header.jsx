export default function Header({ onMenuToggle }) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-surface-900/80 backdrop-blur-xl border-b border-surface-200/60 dark:border-surface-700/60 px-6 py-3 flex items-center justify-between lg:pl-[280px]">
      <button onClick={onMenuToggle} className="lg:hidden p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors">
        <svg className="w-5 h-5 text-surface-600 dark:text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
      <div className="flex items-center gap-2 ml-auto">
        <span className="badge-primary text-xs">✨ AI Powered</span>
      </div>
    </header>
  );
}
