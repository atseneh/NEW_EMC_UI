import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bell, Check, ChevronDown, Mail, PanelLeft, User } from 'lucide-react';
import { HEADER_MESSAGES, HEADER_NOTIFICATIONS } from '../data/gslData';

interface TopBarProps {
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
}

type ActiveMenu = 'messages' | 'notifications' | 'profile' | null;

export const TopBar: React.FC<TopBarProps> = ({
  sidebarCollapsed,
  onToggleSidebar,
  onOpenMobileMenu,
}) => {
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [messages, setMessages] = useState(HEADER_MESSAGES);
  const [notifications, setNotifications] = useState(HEADER_NOTIFICATIONS);
  const [readNotifIds, setReadNotifIds] = useState<Record<string, boolean>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  const unreadMessageCount = messages.filter((m) => m.unread).length;
  const unreadNotifCount = Math.max(0, 10 - Object.keys(readNotifIds).length);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllMessagesRead = () => {
    setMessages((prev) => prev.map((m) => ({ ...m, unread: false })));
  };

  const markAllNotifsRead = () => {
    const all: Record<string, boolean> = {};
    notifications.forEach((n) => {
      all[n.id] = true;
    });
    for (let i = 0; i < 10; i++) {
      all[`extra-${i}`] = true;
    }
    setReadNotifIds(all);
  };

  return (
    <header className="h-14 bg-white border-b border-zinc-200/90 px-4 md:px-6 flex items-center justify-between gap-6 shrink-0">
      {/* Left: sidebar toggle + welcome context */}
      <div className="flex items-center gap-3.5 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded-[3px] text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#360901]/35"
        >
          <PanelLeft className="w-4 h-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-[3px] text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
        >
          <PanelLeft className="w-4 h-4" strokeWidth={1.75} />
        </button>

        <div className="h-4 w-px bg-zinc-200 hidden sm:block" aria-hidden="true" />

        <p className="text-[13.5px] text-zinc-500 truncate">
          Welcome to{' '}
          <span className="font-semibold text-zinc-900">Red Cloud ICT Solutions PLC</span>
        </p>
      </div>

      {/* Right: utility menus */}
      <div ref={containerRef} className="relative flex items-center gap-1.5 shrink-0">
        {/* Messages */}
        <button
          type="button"
          onClick={() => setActiveMenu(activeMenu === 'messages' ? null : 'messages')}
          aria-label="Messages"
          className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-[3px] text-[12.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#360901]/35 ${
            activeMenu === 'messages'
              ? 'bg-zinc-100 text-zinc-950'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80'
          }`}
        >
          <Mail className="w-4 h-4" strokeWidth={1.75} />
          <span className="font-mono text-[11.5px] tabular-nums text-zinc-700">
            {unreadMessageCount}
          </span>
        </button>

        {/* Notifications */}
        <button
          type="button"
          onClick={() => setActiveMenu(activeMenu === 'notifications' ? null : 'notifications')}
          aria-label="Notifications"
          className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-[3px] text-[12.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#360901]/35 ${
            activeMenu === 'notifications'
              ? 'bg-zinc-100 text-zinc-950'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80'
          }`}
        >
          <Bell className="w-4 h-4" strokeWidth={1.75} />
          <span className="font-mono text-[11.5px] tabular-nums text-zinc-700">
            {unreadNotifCount}
          </span>
        </button>

        <div className="h-4 w-px bg-zinc-200 mx-1" aria-hidden="true" />

        {/* Profile */}
        <button
          type="button"
          onClick={() => setActiveMenu(activeMenu === 'profile' ? null : 'profile')}
          aria-label="Account menu"
          className={`inline-flex items-center gap-2 h-8 px-2 rounded-[3px] text-[12.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#360901]/35 ${
            activeMenu === 'profile'
              ? 'bg-zinc-100 text-zinc-950'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80'
          }`}
        >
          <span className="w-6 h-6 rounded-[3px] bg-[#360901] text-white flex items-center justify-center">
            <User className="w-3.5 h-3.5" strokeWidth={1.75} />
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
        </button>

        {/* Popovers */}
        <AnimatePresence>
          {activeMenu === 'messages' && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-10 w-80 bg-white border border-zinc-200 rounded-[4px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] z-40 overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-zinc-100 flex items-center justify-between">
                <span className="text-[13px] font-semibold text-zinc-900">Messages</span>
                <button
                  type="button"
                  onClick={markAllMessagesRead}
                  className="text-[11.5px] text-teal-700 hover:text-teal-800 font-medium"
                >
                  Mark all read
                </button>
              </div>
              <div className="divide-y divide-zinc-100 max-h-72 overflow-y-auto">
                {messages.map((msg) => (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() =>
                      setMessages((prev) =>
                        prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m)),
                      )
                    }
                    className="w-full text-left px-4 py-3 hover:bg-zinc-50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[12.5px] truncate ${
                          msg.unread ? 'font-semibold text-zinc-900' : 'font-medium text-zinc-600'
                        }`}
                      >
                        {msg.sender}
                      </span>
                      <span className="text-[11px] text-zinc-400 shrink-0 tabular-nums">
                        {msg.time}
                      </span>
                    </div>
                    <p className="text-[12px] text-zinc-500 mt-0.5 truncate">{msg.subject}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {activeMenu === 'notifications' && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-10 w-80 bg-white border border-zinc-200 rounded-[4px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] z-40 overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-zinc-100 flex items-center justify-between">
                <span className="text-[13px] font-semibold text-zinc-900">Notifications</span>
                <button
                  type="button"
                  onClick={markAllNotifsRead}
                  className="text-[11.5px] text-teal-700 hover:text-teal-800 font-medium inline-flex items-center gap-1"
                >
                  <Check className="w-3 h-3" />
                  Clear unread
                </button>
              </div>
              <div className="divide-y divide-zinc-100 max-h-72 overflow-y-auto">
                {notifications.map((item) => {
                  const isRead = !!readNotifIds[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setReadNotifIds((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full text-left px-4 py-3 hover:bg-zinc-50 transition-colors flex items-start justify-between gap-3"
                    >
                      <span
                        className={`text-[12.5px] leading-snug ${
                          isRead ? 'text-zinc-500' : 'text-zinc-900 font-medium'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-[11px] text-zinc-400 shrink-0 tabular-nums">
                        {item.time}
                      </span>
                    </button>
                  );
                })}
                {notifications.length === 0 && (
                  <div className="px-4 py-6 text-center text-[12.5px] text-zinc-400">
                    All caught up
                  </div>
                )}
              </div>
              <div className="px-4 py-2.5 bg-zinc-50 border-t border-zinc-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setNotifications([])}
                  className="text-[11.5px] text-zinc-500 hover:text-zinc-800 transition-colors"
                >
                  Dismiss list
                </button>
              </div>
            </motion.div>
          )}

          {activeMenu === 'profile' && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-10 w-64 bg-white border border-zinc-200 rounded-[4px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] z-40 overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-zinc-100">
                <p className="text-[13px] font-semibold text-zinc-900">System Administrator</p>
                <p className="text-[12px] text-zinc-500 truncate">Red Cloud ICT Solutions PLC</p>
              </div>
              <div className="p-1.5 text-[12.5px] text-zinc-700 space-y-0.5">
                <button
                  type="button"
                  onClick={() => setActiveMenu(null)}
                  className="w-full text-left px-3 py-1.5 rounded-[3px] hover:bg-zinc-100 transition-colors"
                >
                  Session preferences
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMenu(null)}
                  className="w-full text-left px-3 py-1.5 rounded-[3px] hover:bg-zinc-100 transition-colors"
                >
                  Branch permissions
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
