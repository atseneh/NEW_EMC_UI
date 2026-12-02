import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Folder, X } from 'lucide-react';
import { REFERENCE_TEMPLATES } from '../data/gslData';
import { ReferenceTemplate, RelationItem } from '../types/gsl';

interface ModalWrapperProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/25 backdrop-blur-[1.5px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.98, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg bg-white border border-zinc-200 rounded-[4px] shadow-[0_16px_40px_rgba(0,0,0,0.08)] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-zinc-100 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[15px] font-semibold text-zinc-950">{title}</h3>
                {subtitle && (
                  <p className="text-[12.5px] text-zinc-500 mt-0.5">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="w-7 h-7 rounded-md inline-flex items-center justify-center text-zinc-400 hover:text-zinc-800 hover:bg-zinc-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface RelationDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  relations: RelationItem[];
  onToggleMandatory: (id: string) => void;
}

export const RelationDetailsDialog: React.FC<RelationDetailsDialogProps> = ({
  open,
  onClose,
  relations,
  onToggleMandatory,
}) => (
  <ModalWrapper
    open={open}
    onClose={onClose}
    title="Relation Details"
    subtitle="Configured entity bindings for GSL -Item"
  >
    <div className="divide-y divide-zinc-100 max-h-80 overflow-y-auto">
      {relations.map((rel) => (
        <div
          key={rel.id}
          className="px-5 py-3 flex items-center justify-between gap-4 text-[13px]"
        >
          <div>
            <p className="font-medium text-zinc-900">{rel.relationType}</p>
            <p className="text-[12px] text-zinc-500">
              {rel.targetGsl} · {rel.cardinality}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleMandatory(rel.id)}
            className={`font-mono text-[12px] ${
              rel.mandatory ? 'text-teal-700 font-medium' : 'text-zinc-400'
            }`}
          >
            {rel.mandatory ? 'Mandatory' : 'Optional'}
          </button>
        </div>
      ))}
    </div>
    <div className="px-5 py-3 bg-zinc-50 border-t border-zinc-100 flex justify-end">
      <button
        type="button"
        onClick={onClose}
        className="px-4 py-1.5 rounded-[3px] bg-zinc-900 text-white text-[12.5px] font-medium hover:bg-zinc-800 transition-colors"
      >
        Done
      </button>
    </div>
  </ModalWrapper>
);

interface ImportReferenceDialogProps {
  open: boolean;
  onClose: () => void;
  onApplyTemplate: (template: ReferenceTemplate) => void;
}

export const ImportReferenceDialog: React.FC<ImportReferenceDialogProps> = ({
  open,
  onClose,
  onApplyTemplate,
}) => {
  const [selectedId, setSelectedId] = useState(REFERENCE_TEMPLATES[0].id);

  const selectedTemplate =
    REFERENCE_TEMPLATES.find((t) => t.id === selectedId) || REFERENCE_TEMPLATES[0];

  return (
    <ModalWrapper
      open={open}
      onClose={onClose}
      title="Import From Reference"
      subtitle="Apply an existing branch or GSL preset configuration"
    >
      <div className="p-4 space-y-2">
        {REFERENCE_TEMPLATES.map((tpl) => {
          const active = tpl.id === selectedId;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setSelectedId(tpl.id)}
              className={`w-full text-left p-3.5 rounded-[3px] border transition-colors ${
                active
                  ? 'border-teal-700 bg-teal-50/40'
                  : 'border-zinc-200 hover:border-zinc-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-medium text-zinc-900">
                  {tpl.name}
                </span>
                {active && <Check className="w-4 h-4 text-teal-700 shrink-0" />}
              </div>
              <p className="text-[12px] text-zinc-500 mt-0.5 tabular-nums">
                {tpl.gslType} · {tpl.branch} · Updated {tpl.updatedAt}
              </p>
            </button>
          );
        })}
      </div>
      <div className="px-5 py-3 bg-zinc-50 border-t border-zinc-100 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-3.5 py-1.5 rounded-[3px] border border-zinc-200 bg-white text-zinc-700 text-[12.5px] font-medium hover:bg-zinc-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            onApplyTemplate(selectedTemplate);
            onClose();
          }}
          className="px-4 py-1.5 rounded-[3px] bg-teal-700 text-white text-[12.5px] font-medium hover:bg-teal-800 transition-colors"
        >
          Apply Reference
        </button>
      </div>
    </ModalWrapper>
  );
};

interface PathBrowserDialogProps {
  open: boolean;
  currentPath: string;
  onClose: () => void;
  onSelectPath: (path: string) => void;
}

const PRESET_PATHS = [
  '\\\\server..',
  '\\\\cnet-fs01\\GSL\\Documents\\Daily',
  '\\\\redcloud-nas\\Archive\\Items',
  'D:\\CNET\\DocumentLibrary\\GSL',
];

export const PathBrowserDialog: React.FC<PathBrowserDialogProps> = ({
  open,
  currentPath,
  onClose,
  onSelectPath,
}) => {
  const [draftPath, setDraftPath] = useState(currentPath);

  return (
    <ModalWrapper
      open={open}
      onClose={onClose}
      title="Document Browser Library URL"
      subtitle="Select or enter a shared UNC directory path"
    >
      <div className="p-4 space-y-3">
        <input
          type="text"
          value={draftPath}
          onChange={(e) => setDraftPath(e.target.value)}
          className="w-full h-9 px-3 rounded-[3px] border border-zinc-200 font-mono text-[12.5px] text-zinc-900 focus:border-teal-700 focus:outline-none"
        />
        <div className="space-y-1">
          {PRESET_PATHS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setDraftPath(p)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[3px] text-left hover:bg-zinc-50 transition-colors"
            >
              <Folder className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span className="font-mono text-[12px] text-zinc-700 truncate">{p}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="px-5 py-3 bg-zinc-50 border-t border-zinc-100 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-3.5 py-1.5 rounded-[3px] border border-zinc-200 bg-white text-zinc-700 text-[12.5px] font-medium hover:bg-zinc-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            onSelectPath(draftPath);
            onClose();
          }}
          className="px-4 py-1.5 rounded-[3px] bg-teal-700 text-white text-[12.5px] font-medium hover:bg-teal-800"
        >
          Select Path
        </button>
      </div>
    </ModalWrapper>
  );
};
