'use client';

import { Search, Bell, User } from 'lucide-react';

interface TopbarProps {
  title?: string;
}

export default function Topbar({ title }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-page/80 backdrop-blur-md border-b border-border-custom">
      <div className="flex items-center justify-between h-16 px-8">
        {/* Left: Page title (optional, set dynamically by pages) */}
        <div className="flex items-center gap-4">
          {title && <h2 className="text-lg font-semibold text-charcoal">{title}</h2>}
        </div>

        {/* Center/Right: Search + Actions */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-64 h-9 pl-9 pr-4 bg-white rounded-lg border border-border-custom text-sm text-charcoal placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-all"
            />
          </div>

          {/* Quick links */}
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-muted">
            <span className="cursor-pointer hover:text-charcoal transition-colors">Analytics</span>
            <span className="cursor-pointer hover:text-charcoal transition-colors">Reports</span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Bell size={18} className="text-gray-500" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-status-urgent rounded-full"></span>
          </button>

          {/* Avatar */}
          <button className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:ring-2 hover:ring-navy/20 transition-all">
            <User size={16} className="text-gray-500" />
          </button>
        </div>
      </div>
    </header>
  );
}
