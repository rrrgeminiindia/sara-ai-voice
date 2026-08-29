'use client';

import { Search, Bell, User } from 'lucide-react';

interface TopbarProps {
  title?: string;
}

export default function Topbar({ title }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-page/80 backdrop-blur-xl border-b border-border-custom">
      <div className="flex items-center justify-between h-16 px-8">
        {/* Left: Page title (optional, set dynamically by pages) */}
        <div className="flex items-center gap-4">
          {title && <h2 className="text-lg font-semibold text-charcoal font-headline">{title}</h2>}
        </div>

        {/* Center/Right: Search + Actions */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted/60" />
            <input
              type="text"
              placeholder="Search..."
              className="w-64 h-9 pl-9 pr-4 bg-surface-low rounded-lg border border-border-custom text-sm text-charcoal placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/40 focus:shadow-glow-cyan transition-all"
            />
          </div>

          {/* Quick links */}
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-muted">
            <span className="cursor-pointer hover:text-cyan transition-colors duration-200">Analytics</span>
            <span className="cursor-pointer hover:text-cyan transition-colors duration-200">Reports</span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors duration-200 group">
            <Bell size={18} className="text-muted group-hover:text-cyan transition-colors duration-200" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-status-urgent rounded-full animate-glow"></span>
          </button>

          {/* Avatar */}
          <button className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan/30 to-violet/30 border border-border-custom flex items-center justify-center hover:shadow-glow-cyan transition-all duration-300">
            <User size={16} className="text-cyan" />
          </button>
        </div>
      </div>
    </header>
  );
}
