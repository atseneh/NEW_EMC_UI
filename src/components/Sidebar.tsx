import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronRight,
  Cloud,
  Database,
  Layers,
  Monitor,
  Settings,
} from 'lucide-react';
import { SIDEBAR_SECTIONS } from '../data/gslData';

interface SidebarProps {
  collapsed: boolean;
  onExpandSidebar: () => void;
  activeNavId: string;
  onSelectNav: (id: string, label: string, breadcrumb: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const SECTION_ICONS: Record<string, React.ReactNode> = {
  gsl: <Database className="w-4 h-4 shrink-0" strokeWidth={1.75} />,
  subsystems: <Layers className="w-4 h-4 shrink-0" strokeWidth={1.75} />,
  devices: <Monitor className="w-4 h-4 shrink-0" strokeWidth={1.75} />,
  'system-setting': <Settings className="w-4 h-4 shrink-0" strokeWidth={1.75} />,
  tools: <Cloud className="w-4 h-4 shrink-0" strokeWidth={1.75} />,
};

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onExpandSidebar,
  activeNavId,
  onSelectNav,
  mobileOpen,
  onCloseMobile,
}) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    gsl: true,
    subsystems: false,
    devices: false,
    'system-setting': false,
    tools: false,
  });

  const toggleSection = (sectionId: string) => {
    if (collapsed) {
      onExpandSidebar();
      setExpandedSections((prev) => ({
        ...prev,
        [sectionId]: true,
      }));
      return;
    }
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#360901] text-white/90 border-r border-black/25 select-none">
      {/* Brand header */}
      <div className="h-14 px-3.5 flex items-center gap-3 border-b border-white/10 shrink-0">
        <div className="w-7 h-7 rounded-[3px] bg-white/12 border border-white/15 text-white flex items-center justify-center shrink-0">
          <svg
            viewBox="0 0 20 20"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="6" height="6" rx="0.5" />
            <rect x="11" y="3" width="6" height="6" rx="0.5" className="opacity-50" />
            <rect x="3" y="11" width="6" height="6" rx="0.5" className="opacity-50" />
            <rect x="11" y="11" width="6" height="6" rx="0.5" />
          </svg>
        </div>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.16 }}
            className="text-[15px] font-semibold tracking-wide text-white whitespace-nowrap shrink-0"
          >
            CNET EMC
          </motion.span>
        )}
      </div>

      {/* Navigation sections */}
      <nav aria-label="Primary modules" className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        {SIDEBAR_SECTIONS.map((section) => {
          const isOpen = !!expandedSections[section.id];
          const hasActiveChild = section.children.some((c) => c.id === activeNavId);

          return (
            <div key={section.id} className="space-y-0.5">
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                title={collapsed ? section.label : undefined}
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-2.5'
                } py-2 rounded-[3px] text-[13px] font-medium tracking-[0.01em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                  hasActiveChild
                    ? 'text-white bg-white/14'
                    : 'text-white/75 hover:text-white hover:bg-white/8'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className={hasActiveChild ? 'text-white' : 'text-white/70'}>
                    {SECTION_ICONS[section.id]}
                  </span>
                  {!collapsed && <span className="truncate">{section.label}</span>}
                </span>
                {!collapsed && (
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="text-white/50 shrink-0"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </motion.span>
                )}
              </button>

              <AnimatePresence initial={false}>
                {isOpen && !collapsed && (
                  <motion.div
                    key={`${section.id}-children`}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="pl-5 pr-1 py-0.5 space-y-0.5"
                  >
                    {section.children.map((child) => {
                      const isActive = child.id === activeNavId;
                      return (
                        <button
                          key={child.id}
                          type="button"
                          onClick={() => {
                            onSelectNav(child.id, child.label, child.breadcrumb);
                            onCloseMobile();
                          }}
                          className={`relative w-full text-left px-2.5 py-1.5 rounded-[3px] text-[12.5px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 whitespace-nowrap truncate ${
                            isActive
                              ? 'text-[#360901] font-semibold'
                              : 'text-white/70 hover:text-white hover:bg-white/8'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="sidebar-active-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                              className="absolute inset-0 bg-white rounded-[3px] -z-0"
                            />
                          )}
                          <span className="relative z-10 flex items-center gap-2">
                            <span className="truncate">{child.label}</span>
                          </span>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Subtle entity label at bottom of sidebar */}
      {!collapsed && (
        <div className="px-4 py-3 border-t border-white/10 text-[11.5px] text-white/60 truncate">
          Red Cloud ICT Solutions
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop rail */}
      <aside
        className={`hidden md:block shrink-0 transition-[width] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          collapsed ? 'w-[60px]' : 'w-[240px]'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-zinc-950/30 backdrop-blur-[1px]"
            />
            <motion.aside
              initial={{ x: -250 }}
              animate={{ x: 0 }}
              exit={{ x: -250 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-[240px] h-full"
            >
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
