'use client'

export default function Header() {
  return (
    <header className="w-full h-20 flex items-center justify-between px-8 border-b-4 border-sepia bg-paper paper-texture shadow-vintage relative">
      <h1 className="text-4xl font-display font-bold text-text-primary text-shadow-vintage">Dashboard</h1>
      
      <div className="flex items-center gap-4">
        {/* Search Box */}
        <div className="flex items-center gap-2 px-4 h-12 bg-card paper-texture border-2 border-sepia rounded-md w-[300px] shadow-vintage">
          <span className="material-symbols-rounded text-text-muted text-xl">search</span>
          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="flex-1 bg-transparent text-base text-text-secondary placeholder:text-text-muted/70 outline-none font-body"
          />
        </div>

        {/* Notifications */}
        <button className="p-2 hover:bg-vintage-tan/30 rounded-md transition-colors border-2 border-transparent hover:border-sepia/30">
          <span className="material-symbols-rounded text-text-primary text-2xl">notifications</span>
        </button>

        {/* User Avatar */}
        <div className="w-12 h-12 bg-primary rounded-full border-2 border-sepia shadow-vintage"></div>
      </div>
    </header>
  )
}
