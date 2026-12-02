import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  GitFork,
  Plus,
  Save,
  Settings2,
} from 'lucide-react';
import { BRANCHES, GSL_TYPES } from '../data/gslData';

interface ActionToolbarProps {
  pageTitle: string;
  breadcrumb: string;
  selectedGslType: string;
  onSelectGslType: (val: string) => void;
  selectedBranch: string;
  onSelectBranch: (val: string) => void;
  dirtyCount: number;
  isSaving: boolean;
  onSave: () => void;
  onNew: () => void;
  onOpenRelations: () => void;
  onOpenImportReference: () => void;
}

export const ActionToolbar: React.FC<ActionToolbarProps> = ({
  pageTitle,
  breadcrumb,
  selectedGslType,
  onSelectGslType,
  selectedBranch,
  onSelectBranch,
  dirtyCount,
  isSaving,
  onSave,
  onNew,
  onOpenRelations,
  onOpenImportReference,
}) => {
  const [openDropdown, setOpenDropdown] = useState<'gslType' | 'branch' | null>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={toolbarRef} className="bg-white border-b border-zinc-200/90 px-4 md:px-6 pt-4 pb-3.5">
      {/* Title + Breadcrumb row */}
      <div className="flex items-center justify-between gap-4 mb-3.5">
        <div className="flex items-baseline gap-3 min-w-0">
          <h1 className="text-[18px] font-semibold tracking-tight text-zinc-950 truncate">
            {pageTitle}
          </h1>
          {dirtyCount > 0 && (
            <motion.span
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[12px] text-amber-700 font-medium whitespace-nowrap shrink-0 tabular-nums"
            >
              {dirtyCount} unsaved {dirtyCount === 1 ? 'change' : 'changes'}
            </motion.span>
          )}
        </div>

        <nav aria-label="Breadcrumb" className="text-[12px] text-zinc-500 whitespace-nowrap shrink-0">
          {breadcrumb}
        </nav>
      </div>

      {/* Action Controls Row */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Primary CTA: Save */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onSave}
          disabled={isSaving}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-[3px] bg-teal-700 hover:bg-teal-800 text-white text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/40 disabled:opacity-70"
        >
          <Save className="w-3.5 h-3.5" strokeWidth={1.85} />
          <span>{isSaving ? 'Saving...' : 'Save'}</span>
        </motion.button>

        {/* Secondary: New */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onNew}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[3px] bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-zinc-800 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#360901]/35"
        >
          <Plus className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.85} />
          <span>New</span>
        </motion.button>

        {/* Secondary: Relation Details */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onOpenRelations}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[3px] bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-zinc-800 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#360901]/35"
        >
          <GitFork className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.85} />
          <span>Relation Details</span>
        </motion.button>

        <div className="h-5 w-px bg-zinc-200 mx-1 hidden sm:block" aria-hidden="true" />

        {/* Select Gsl Type ... */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown(openDropdown === 'gslType' ? null : 'gslType')
            }
            className={`inline-flex items-center justify-between gap-2.5 h-9 min-w-[180px] max-w-[230px] px-3 rounded-[3px] border text-[13px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/40 ${
              openDropdown === 'gslType'
                ? 'border-teal-700 bg-white ring-2 ring-teal-700/10 text-zinc-900'
                : 'border-zinc-200 bg-white hover:border-zinc-300 text-zinc-800'
            }`}
          >
            <span className="truncate">
              {selectedGslType ? selectedGslType : (
                <span className="text-zinc-400">Select Gsl Type ...</span>
              )}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-zinc-400 shrink-0 transition-transform duration-150 ${
                openDropdown === 'gslType' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {openDropdown === 'gslType' && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 3, scale: 0.98 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-10 w-56 bg-white border border-zinc-200 rounded-[4px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] py-1 z-30"
              >
                {GSL_TYPES.map((typeName) => {
                  const active = selectedGslType === typeName;
                  return (
                    <button
                      key={typeName}
                      type="button"
                      onClick={() => {
                        onSelectGslType(typeName);
                        setOpenDropdown(null);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-1.5 text-[12.5px] transition-colors ${
                        active
                          ? 'text-teal-800 bg-teal-50/70 font-medium'
                          : 'text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="truncate">{typeName}</span>
                      {active && <Check className="w-3.5 h-3.5 text-teal-700 shrink-0" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Import From Reference */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onOpenImportReference}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[3px] bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-zinc-800 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#360901]/35"
        >
          <Settings2 className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.85} />
          <span>Import From Reference</span>
        </motion.button>

        {/* Select Branch... */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown(openDropdown === 'branch' ? null : 'branch')
            }
            className={`inline-flex items-center justify-between gap-2.5 h-9 min-w-[185px] max-w-[250px] px-3 rounded-[3px] border text-[13px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/40 ${
              openDropdown === 'branch'
                ? 'border-teal-700 bg-white ring-2 ring-teal-700/10 text-zinc-900'
                : 'border-zinc-200 bg-white hover:border-zinc-300 text-zinc-800'
            }`}
          >
            <span className="truncate">
              {selectedBranch ? selectedBranch : (
                <span className="text-zinc-400">Select Branch...</span>
              )}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-zinc-400 shrink-0 transition-transform duration-150 ${
                openDropdown === 'branch' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {openDropdown === 'branch' && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 3, scale: 0.98 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-10 w-64 bg-white border border-zinc-200 rounded-[4px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] py-1 z-30"
              >
                {BRANCHES.map((branchName) => {
                  const active = selectedBranch === branchName;
                  return (
                    <button
                      key={branchName}
                      type="button"
                      onClick={() => {
                        onSelectBranch(branchName);
                        setOpenDropdown(null);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-1.5 text-[12.5px] transition-colors ${
                        active
                          ? 'text-teal-800 bg-teal-50/70 font-medium'
                          : 'text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="truncate">{branchName}</span>
                      {active && <Check className="w-3.5 h-3.5 text-teal-700 shrink-0" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
