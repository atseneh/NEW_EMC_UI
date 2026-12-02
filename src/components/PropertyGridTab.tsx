import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronRight,
  FolderOpen,
  Minus,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { GslProperty, PropertyGroup } from '../types/gsl';

interface PropertyGridTabProps {
  groups: PropertyGroup[];
  savedValues: Record<string, string | boolean | number>;
  selectedPropertyId: string;
  onSelectProperty: (id: string) => void;
  onUpdateProperty: (id: string, value: string | boolean | number) => void;
  onBrowsePath: (propertyId: string) => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

function formatDisplayValue(val: string | boolean | number | undefined): string {
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (val === undefined || val === '') return '—';
  return String(val);
}

export const PropertyGridTab: React.FC<PropertyGridTabProps> = ({
  groups,
  savedValues,
  selectedPropertyId,
  onSelectProperty,
  onUpdateProperty,
  onBrowsePath,
  searchInputRef,
}) => {
  const [query, setQuery] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'document-browser': true,
    'general-setting': false,
    'label-printing': false,
    'location-setting': false,
    'log-setting': false,
    'mobile-setting': false,
    'price-formula-setting': false,
  });

  const trimmedQuery = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!trimmedQuery) return groups;
    return groups
      .map((group) => ({
        ...group,
        properties: group.properties.filter(
          (p) =>
            p.label.toLowerCase().includes(trimmedQuery) ||
            group.name.toLowerCase().includes(trimmedQuery) ||
            String(p.value).toLowerCase().includes(trimmedQuery),
        ),
      }))
      .filter((group) => group.properties.length > 0);
  }, [groups, trimmedQuery]);

  const allExpanded = useMemo(
    () => groups.every((g) => expandedGroups[g.id]),
    [groups, expandedGroups],
  );

  const toggleAllGroups = () => {
    const nextState = !allExpanded;
    const next: Record<string, boolean> = {};
    groups.forEach((g) => {
      next[g.id] = nextState;
    });
    setExpandedGroups(next);
  };

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const selectedContext = useMemo(() => {
    for (const group of groups) {
      const found = group.properties.find((p) => p.id === selectedPropertyId);
      if (found) {
        return { property: found, groupName: group.name };
      }
    }
    const firstGroup = groups[0];
    return firstGroup && firstGroup.properties[0]
      ? { property: firstGroup.properties[0], groupName: firstGroup.name }
      : null;
  }, [groups, selectedPropertyId]);

  const renderInlineEditor = (prop: GslProperty) => {
    if (prop.type === 'boolean') {
      const checked = Boolean(prop.value);
      return (
        <div className="flex items-center justify-end gap-2.5">
          <span
            className={`font-mono text-[12px] tabular-nums ${
              checked ? 'text-teal-800 font-semibold' : 'text-zinc-600'
            }`}
          >
            {checked ? 'True' : 'False'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={`Toggle ${prop.label}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelectProperty(prop.id);
              onUpdateProperty(prop.id, !checked);
            }}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-[3px] border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#360901]/35 ${
              checked
                ? 'bg-teal-700 border-teal-700'
                : 'bg-zinc-200 border-zinc-300/90'
            }`}
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 520, damping: 34 }}
              className={`pointer-events-none inline-block h-4 w-4 rounded-[2px] bg-white shadow-xs transform ${
                checked ? 'translate-x-4' : 'translate-x-0'
              }`}
              style={{ marginTop: '1px', marginLeft: '1px' }}
            />
          </button>
        </div>
      );
    }

    if (prop.type === 'select' && prop.options) {
      return (
        <select
          aria-label={prop.label}
          value={String(prop.value)}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => {
            onSelectProperty(prop.id);
            onUpdateProperty(prop.id, e.target.value);
          }}
          className="w-full max-w-[190px] h-7 px-2 rounded-[3px] border border-transparent hover:border-zinc-300 focus:border-teal-700 focus:outline-none bg-transparent focus:bg-white text-[12.5px] text-zinc-900 text-right cursor-pointer transition-colors"
        >
          {prop.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );
    }

    if (prop.type === 'path') {
      return (
        <div
          className="flex items-center justify-end gap-1.5 w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="text"
            aria-label={prop.label}
            value={String(prop.value)}
            onFocus={() => onSelectProperty(prop.id)}
            onChange={(e) => onUpdateProperty(prop.id, e.target.value)}
            className="w-full max-w-[165px] h-7 px-2 rounded-[3px] border border-transparent hover:border-zinc-300 focus:border-teal-700 focus:outline-none bg-transparent focus:bg-white font-mono text-[12px] text-zinc-800 text-right transition-colors"
          />
          <button
            type="button"
            onClick={() => {
              onSelectProperty(prop.id);
              onBrowsePath(prop.id);
            }}
            title="Browse network path"
            className="inline-flex items-center justify-center h-7 w-7 rounded-[3px] border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900 transition-colors shrink-0"
          >
            <FolderOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        </div>
      );
    }

    return (
      <input
        type={prop.type === 'number' ? 'number' : 'text'}
        aria-label={prop.label}
        value={String(prop.value)}
        onClick={(e) => e.stopPropagation()}
        onFocus={() => onSelectProperty(prop.id)}
        onChange={(e) =>
          onUpdateProperty(
            prop.id,
            prop.type === 'number' ? Number(e.target.value) : e.target.value,
          )
        }
        className="w-full max-w-[160px] h-7 px-2 rounded-[3px] border border-transparent hover:border-zinc-300 focus:border-teal-700 focus:outline-none bg-transparent focus:bg-white font-mono text-[12px] text-zinc-900 text-right tabular-nums transition-colors"
      />
    );
  };

  const selectedPrevValue = selectedContext
    ? savedValues[selectedContext.property.id]
    : undefined;
  const selectedIsChanged = selectedContext
    ? selectedContext.property.value !== selectedPrevValue
    : false;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.42fr)_minmax(320px,0.98fr)] gap-4 items-stretch">
      {/* Left Pane: Find + Collapsible Property Grid */}
      <div className="bg-white border border-zinc-200 rounded-[4px] flex flex-col overflow-hidden min-h-[520px]">
        {/* Search & Expand/Collapse Header */}
        <div className="px-4 py-3 border-b border-zinc-200/90 flex items-center gap-3 bg-zinc-50/70">
          <label
            htmlFor="property-find-input"
            className="text-[12.5px] font-medium text-zinc-600 shrink-0"
          >
            Find
          </label>
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              id="property-find-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter properties or values..."
              className="w-full h-8 pl-8 pr-8 rounded-[3px] border border-zinc-200 bg-white text-[13px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/10 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={toggleAllGroups}
            title={allExpanded ? 'Collapse all categories' : 'Expand all categories'}
            aria-label={allExpanded ? 'Collapse all categories' : 'Expand all categories'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-[3px] border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-600 hover:text-zinc-900 transition-colors shrink-0"
          >
            {allExpanded ? (
              <Minus className="w-3.5 h-3.5" strokeWidth={1.85} />
            ) : (
              <Plus className="w-3.5 h-3.5" strokeWidth={1.85} />
            )}
          </button>
        </div>

        {/* Column Subheaders */}
        <div className="grid grid-cols-[1.1fr_1fr] px-4 py-2 border-b border-zinc-200/70 text-[11.5px] font-medium text-zinc-400 bg-white">
          <span>Property</span>
          <span className="text-right">Value</span>
        </div>

        {/* Accordion Property Tree */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-100">
          {filteredGroups.length === 0 ? (
            <div className="py-16 px-6 text-center">
              <p className="text-[13.5px] font-medium text-zinc-700">
                No matching properties found
              </p>
              <p className="text-[12.5px] text-zinc-400 mt-1">
                Try searching for a different setting name or clear the filter.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 px-3.5 py-1.5 rounded-[3px] border border-zinc-200 text-[12.5px] font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
              >
                Clear search
              </button>
            </div>
          ) : (
            filteredGroups.map((group) => {
              const isExpanded = trimmedQuery ? true : !!expandedGroups[group.id];
              const groupDirtyCount = group.properties.filter(
                (p) => p.value !== savedValues[p.id],
              ).length;

              return (
                <div key={group.id} className="bg-white">
                  {/* Category Header Row */}
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isExpanded}
                    className="w-full flex items-center justify-between px-4 py-2.5 bg-zinc-50/90 hover:bg-zinc-100/80 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#360901]/35"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <motion.span
                        animate={{ rotate: isExpanded ? 90 : 0 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="text-zinc-500 shrink-0"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </motion.span>
                      <span className="text-[13px] font-semibold text-zinc-800 truncate">
                        {group.name}
                      </span>
                    </span>

                    <span className="flex items-center gap-2.5 text-[11.5px] text-zinc-400 tabular-nums shrink-0">
                      {groupDirtyCount > 0 && (
                        <span className="text-amber-700 font-medium">
                          {groupDirtyCount} changed
                        </span>
                      )}
                      <span>{group.properties.length}</span>
                    </span>
                  </button>

                  {/* Properties List */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="divide-y divide-zinc-100 border-t border-zinc-100"
                      >
                        {group.properties.map((prop) => {
                          const isSelected = prop.id === selectedPropertyId;
                          const isModified = prop.value !== savedValues[prop.id];

                          return (
                            <div
                              key={prop.id}
                              role="button"
                              tabIndex={0}
                              aria-selected={isSelected}
                              onClick={() => onSelectProperty(prop.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  onSelectProperty(prop.id);
                                }
                              }}
                              className={`relative grid grid-cols-[1.1fr_1fr] items-center gap-3 px-4 pl-8 min-h-[42px] py-1.5 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#360901]/40 ${
                                isSelected
                                  ? 'bg-[#360901]/[0.09] ring-1 ring-inset ring-[#360901]/25'
                                  : 'hover:bg-zinc-50'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`text-[13px] truncate transition-colors ${
                                    isSelected
                                      ? 'font-semibold text-[#360901]'
                                      : 'text-zinc-700'
                                  }`}
                                >
                                  {prop.label}
                                </span>
                                {isModified && (
                                  <span
                                    className="text-[11px] text-amber-700 font-medium shrink-0"
                                    title="Value changed (pending save)"
                                  >
                                    Modified
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center justify-end min-w-0">
                                {renderInlineEditor(prop)}
                              </div>
                            </div>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right Pane: Tinted Property Display & Value Comparison */}
      <div className="bg-[#EBF3F5] border border-[#C8DCE1] rounded-[4px] flex flex-col justify-between overflow-hidden min-h-[420px]">
        <AnimatePresence mode="wait">
          {selectedContext ? (
            <motion.div
              key={selectedContext.property.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 flex flex-col h-full justify-between gap-6"
            >
              <div className="space-y-5">
                {/* Quiet metadata line */}
                <div className="flex items-center justify-between gap-2 text-[12px] text-slate-600">
                  <span>
                    {selectedContext.groupName}
                    <span className="mx-1.5 text-slate-400" aria-hidden="true">
                      /
                    </span>
                    <span className="font-semibold text-slate-800">
                      {selectedContext.property.context}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {selectedContext.property.type}
                  </span>
                </div>

                {/* Selected Property Title & Description */}
                <div className="space-y-2">
                  <h2 className="text-[20px] font-semibold tracking-tight text-zinc-950 leading-snug">
                    {selectedContext.property.label}
                  </h2>
                  <p className="text-[13.5px] leading-relaxed text-slate-700">
                    {selectedContext.property.description}
                  </p>
                </div>

                {/* Clear Previous vs Current Value Comparison */}
                <div className="pt-4 border-t border-[#C8DCE1]/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-slate-700">
                      Value Comparison
                    </span>
                    <span
                      className={`text-[11.5px] font-medium ${
                        selectedIsChanged ? 'text-amber-800' : 'text-slate-500'
                      }`}
                    >
                      {selectedIsChanged ? 'Modified · Unsaved' : 'Unchanged'}
                    </span>
                  </div>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2">
                    {/* Previous Value */}
                    <div className="bg-white/90 border border-[#C8DCE1] rounded-[3px] p-3 flex flex-col justify-between gap-1.5 min-w-0">
                      <span className="text-[11px] font-medium text-slate-500">
                        Previous Value
                      </span>
                      <span className="font-mono text-[13.5px] font-medium text-slate-700 tabular-nums truncate">
                        {formatDisplayValue(selectedPrevValue)}
                      </span>
                    </div>

                    <div className="flex items-center justify-center text-slate-400">
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </div>

                    {/* Current Changed Value */}
                    <div
                      className={`rounded-[3px] p-3 border flex flex-col justify-between gap-1.5 min-w-0 transition-colors ${
                        selectedIsChanged
                          ? 'bg-white border-teal-700 ring-1 ring-teal-700/15'
                          : 'bg-white/90 border-[#C8DCE1]'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-medium ${
                          selectedIsChanged ? 'text-teal-800' : 'text-slate-500'
                        }`}
                      >
                        Current Value
                      </span>
                      <span
                        className={`font-mono text-[13.5px] font-semibold tabular-nums truncate ${
                          selectedIsChanged ? 'text-teal-800' : 'text-zinc-900'
                        }`}
                      >
                        {formatDisplayValue(selectedContext.property.value)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live Editor Surface */}
                <div className="pt-4 border-t border-[#C8DCE1]/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-slate-700">
                      Edit Setting
                    </span>
                    {selectedIsChanged && selectedPrevValue !== undefined && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProperty(
                            selectedContext.property.id,
                            selectedPrevValue,
                          )
                        }
                        className="inline-flex items-center gap-1 text-[12px] text-slate-600 hover:text-zinc-950 transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Revert to previous
                      </button>
                    )}
                  </div>

                  <div className="p-3 rounded-[3px] bg-white border border-[#C8DCE1] flex items-center justify-between gap-3">
                    <span className="text-[12.5px] text-slate-600">New value</span>
                    {renderInlineEditor(selectedContext.property)}
                  </div>
                </div>
              </div>

              {/* Bottom Reference Metadata */}
              <div className="pt-4 border-t border-[#C8DCE1]/80 space-y-2 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Factory Default</span>
                  <span className="font-mono text-slate-800 tabular-nums">
                    {formatDisplayValue(selectedContext.property.defaultValue)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Setting Scope</span>
                  <span className="font-medium text-slate-800">
                    {selectedContext.property.context}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="p-6 flex items-center justify-center h-full text-[13px] text-slate-500">
              Select a property row to view previous and current values
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
