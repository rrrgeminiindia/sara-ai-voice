'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Phone,
  Users,
  PhoneForwarded,
  AlertTriangle,
  Bot,
  BookOpen,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navGroups = [
  {
    label: '',
    items: [
      { label: 'Overview', href: '/', icon: LayoutDashboard },
      { label: 'Calls', href: '/calls', icon: Phone },
      { label: 'Clients', href: '/clients', icon: Users },
    ],
  },
  {
    label: '',
    items: [
      { label: 'Callbacks', href: '/callbacks', icon: PhoneForwarded },
      { label: 'Urgent Matters', href: '/urgent', icon: AlertTriangle },
    ],
  },
  {
    label: '',
    items: [
      { label: 'Sara Agent', href: '/sara-agent', icon: Bot },
      { label: 'Knowledge Base', href: '/knowledge-base', icon: BookOpen },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-[250px] bg-surface-low/90 backdrop-blur-xl border-r border-border-custom flex flex-col">
      {/* Logo & Sara Status */}
      <div className="px-5 py-5 border-b border-border-custom">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan to-violet rounded-xl flex items-center justify-center shadow-glow-cyan">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <div>
            <h1 className="font-semibold text-charcoal text-base leading-tight font-headline">Apex Law Firm</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-status-complete inline-block status-dot-active"></span>
              <span className="text-xs text-muted">Sara: Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navGroups.map((group, gi) => (
          <div key={gi} className={cn(gi > 0 && 'mt-2 pt-2 border-t border-white/5')}>
            {group.label && (
              <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted/60 font-mono">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative',
                      active
                        ? 'bg-cyan/10 text-cyan shadow-glow-cyan'
                        : 'text-muted hover:bg-white/5 hover:text-charcoal'
                    )}
                  >
                    {active && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-cyan rounded-r-full shadow-neon" />
                    )}
                    <Icon size={18} strokeWidth={active ? 2 : 1.5} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom: Admin */}
      <div className="px-3 py-3 border-t border-border-custom">
        <Link
          href="/settings"
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative',
            isActive('/settings')
              ? 'bg-cyan/10 text-cyan shadow-glow-cyan'
              : 'text-muted hover:bg-white/5 hover:text-charcoal'
          )}
        >
          {isActive('/settings') && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-cyan rounded-r-full shadow-neon" />
          )}
          <Settings size={18} strokeWidth={isActive('/settings') ? 2 : 1.5} />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
