/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Check } from 'lucide-react';
import {
  GSL_TABS,
  INITIAL_PROPERTY_GROUPS,
  INITIAL_RELATIONS,
} from './data/gslData';
import { GslTabId, PropertyGroup, ReferenceTemplate } from './types/gsl';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { ActionToolbar } from './components/ActionToolbar';
import { PropertyGridTab } from './components/PropertyGridTab';
import { SecondaryTabs } from './components/SecondaryTabs';
import {
  ImportReferenceDialog,
  PathBrowserDialog,
  RelationDetailsDialog,
} from './components/Dialogs';

function buildValueMap(groups: PropertyGroup[]): Record<string, string | boolean | number> {
  const map: Record<string, string | boolean | number> = {};
  groups.forEach((g) => {
    g.properties.forEach((p) => {
      map[p.id] = p.value;
    });
  });
  return map;
}

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeNav, setActiveNav] = useState({
    id: 'gsl-item',
    label: 'GSL -Item',
    breadcrumb: 'Home > gSL',
  });

  const [activeTab, setActiveTab] = useState<GslTabId>('Property');
  const [selectedGslType, setSelectedGslType] = useState<string>('');
  const [selectedBranch, setSelectedBranch] = useState<string>('');

  const [propertyGroups, setPropertyGroups] = useState<PropertyGroup[]>(INITIAL_PROPERTY_GROUPS);
  const [savedValues, setSavedValues] = useState<Record<string, string | boolean | number>>(() =>
    buildValueMap(INITIAL_PROPERTY_GROUPS),
  );
  const [secondaryDirtyCount, setSecondaryDirtyCount] = useState(0);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('enable-search-bar');

  const [relations, setRelations] = useState(INITIAL_RELATIONS);
  const [relationsOpen, setRelationsOpen] = useState(false);
  const [importRefOpen, setImportRefOpen] = useState(false);
  const [browsingPathPropId, setBrowsingPathPropId] = useState<string | null>(null);

  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const dirtyPropertyCount = useMemo(() => {
    let count = 0;
    propertyGroups.forEach((g) => {
      g.properties.forEach((p) => {
        if (p.value !== savedValues[p.id]) count += 1;
      });
    });
    return count + secondaryDirtyCount;
  }, [propertyGroups, savedValues, secondaryDirtyCount]);

  const handleUpdateProperty = useCallback(
    (id: string, value: string | boolean | number) => {
      setPropertyGroups((prev) =>
        prev.map((group) => ({
          ...group,
          properties: group.properties.map((prop) =>
            prop.id === id ? { ...prop, value } : prop,
          ),
        })),
      );
    },
    [],
  );

  const handleSave = useCallback(() => {
    setIsSaving(true);
    setTimeout(() => {
      setSavedValues(buildValueMap(propertyGroups));
      setSecondaryDirtyCount(0);
      setIsSaving(false);
      showToast(`${activeNav.label} settings saved`);
    }, 220);
  }, [activeNav.label, propertyGroups, showToast]);

  const handleNew = useCallback(() => {
    setPropertyGroups(INITIAL_PROPERTY_GROUPS);
    setSelectedGslType('');
    setSelectedBranch('');
    setSecondaryDirtyCount(0);
    setSelectedPropertyId('enable-search-bar');
    showToast('Reset to clean configuration draft');
  }, [showToast]);

  const handleApplyReference = useCallback(
    (template: ReferenceTemplate) => {
      setPropertyGroups((prev) =>
        prev.map((group) => ({
          ...group,
          properties: group.properties.map((prop) =>
            Object.prototype.hasOwnProperty.call(template.overrides, prop.id)
              ? { ...prop, value: template.overrides[prop.id] }
              : prop,
          ),
        })),
      );
      if (template.gslType) setSelectedGslType(template.gslType);
      if (template.branch) setSelectedBranch(template.branch);
      showToast(`Applied "${template.name}"`);
    },
    [showToast],
  );

  const currentPathValue = useMemo(() => {
    if (!browsingPathPropId) return '';
    for (const group of propertyGroups) {
      const found = group.properties.find((p) => p.id === browsingPathPropId);
      if (found) return String(found.value);
    }
    return '';
  }, [browsingPathPropId, propertyGroups]);

  // Keyboard shortcuts: Cmd/Ctrl+S to Save
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSave]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen h-screen flex bg-[#F3F4F6] text-zinc-900 overflow-hidden">
        {/* Left Navigation Sidebar */}
        <Sidebar
          collapsed={sidebarCollapsed}
          onExpandSidebar={() => setSidebarCollapsed(false)}
          activeNavId={activeNav.id}
          onSelectNav={(id, label, breadcrumb) => {
            setActiveNav({ id, label, breadcrumb });
            setActiveTab('Property');
          }}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        {/* Main Application Shell */}
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
          <TopBar
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={() => setSidebarCollapsed((c) => !c)}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
          />

          <ActionToolbar
            pageTitle={activeNav.label}
            breadcrumb={activeNav.breadcrumb}
            selectedGslType={selectedGslType}
            onSelectGslType={setSelectedGslType}
            selectedBranch={selectedBranch}
            onSelectBranch={setSelectedBranch}
            dirtyCount={dirtyPropertyCount}
            isSaving={isSaving}
            onSave={handleSave}
            onNew={handleNew}
            onOpenRelations={() => setRelationsOpen(true)}
            onOpenImportReference={() => setImportRefOpen(true)}
          />

          {/* Configuration Tab Bar */}
          <div className="bg-white border-b border-zinc-200/90 px-4 md:px-6 shrink-0 overflow-x-auto">
            <div
              role="tablist"
              aria-label="GSL configuration sections"
              className="flex items-center gap-6"
            >
              {GSL_TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`relative py-3 text-[13px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:text-[#360901] ${
                      isActive
                        ? 'font-semibold text-zinc-950'
                        : 'font-medium text-zinc-500 hover:text-zinc-800'
                    }`}
                  >
                    {tab}
                    {isActive && (
                      <motion.span
                        layoutId="gsl-tab-underline"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#360901]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Workspace Canvas */}
          <main className="flex-1 overflow-y-auto p-4 bg-[#F3F4F6]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeNav.id}-${activeTab}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                {activeTab === 'Property' ? (
                  <PropertyGridTab
                    groups={propertyGroups}
                    savedValues={savedValues}
                    selectedPropertyId={selectedPropertyId}
                    onSelectProperty={setSelectedPropertyId}
                    onUpdateProperty={handleUpdateProperty}
                    onBrowsePath={(propId) => setBrowsingPathPropId(propId)}
                    searchInputRef={searchInputRef}
                  />
                ) : (
                  <SecondaryTabs
                    activeTab={activeTab}
                    selectedGslType={selectedGslType}
                    selectedBranch={selectedBranch}
                    onMarkDirty={() => setSecondaryDirtyCount((c) => c + 1)}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Quiet Footer */}
          <footer className="h-10 bg-white border-t border-zinc-200/80 px-4 md:px-6 flex items-center justify-between gap-4 text-[11.5px] text-zinc-500 shrink-0">
            <p className="truncate">
              Copyright &copy; 2023{' '}
              <span className="font-medium text-zinc-800">
                CNET Software Technologies P.L.C.
              </span>{' '}
              All rights reserved.
            </p>
            <span className="font-mono text-[11.5px] text-zinc-500 tabular-nums whitespace-nowrap shrink-0">
              Version 7.0.0
            </span>
          </footer>
        </div>

        {/* Modals & Drawers */}
        <RelationDetailsDialog
          open={relationsOpen}
          onClose={() => setRelationsOpen(false)}
          relations={relations}
          onToggleMandatory={(id) => {
            setRelations((prev) =>
              prev.map((r) => (r.id === id ? { ...r, mandatory: !r.mandatory } : r)),
            );
            setSecondaryDirtyCount((c) => c + 1);
          }}
        />

        <ImportReferenceDialog
          open={importRefOpen}
          onClose={() => setImportRefOpen(false)}
          onApplyTemplate={handleApplyReference}
        />

        <PathBrowserDialog
          key={browsingPathPropId || 'closed'}
          open={browsingPathPropId !== null}
          currentPath={currentPathValue}
          onClose={() => setBrowsingPathPropId(null)}
          onSelectPath={(newPath) => {
            if (browsingPathPropId) {
              handleUpdateProperty(browsingPathPropId, newPath);
            }
          }}
        />

        {/* Minimalist Save / Action Feedback Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-14 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#360901] text-white text-[12.5px] font-medium shadow-[0_8px_24px_rgba(0,0,0,0.14)]"
            >
              <Check className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
