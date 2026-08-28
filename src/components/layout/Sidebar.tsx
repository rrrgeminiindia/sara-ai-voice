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
    <aside className="fixed left-0 top-0 z-40 h-screen w-[250px] bg-white border-r border-border-custom flex flex-col">
      {/* Logo & Sara Status */}
      <div className="px-5 py-5 border-b border-border-custom">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <div>
            <h1 className="font-semibold text-charcoal text-base leading-tight">Apex Law Firm</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-status-complete inline-block"></span>
              <span className="text-xs text-muted">Sara: Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navGroups.map((group, gi) => (
          <div key={gi} className={cn(gi > 0 && 'mt-2 pt-2 border-t border-gray-100')}>
            {group.label && (
              <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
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
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                      active
                        ? 'bg-navy-light text-navy'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    )}
                  >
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
            'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
            isActive('/settings')
              ? 'bg-navy-light text-navy'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          )}
        >
          <Settings size={18} strokeWidth={isActive('/settings') ? 2 : 1.5} />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
