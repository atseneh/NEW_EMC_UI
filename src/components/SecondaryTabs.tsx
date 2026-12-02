import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  INITIAL_ACCOUNT_MAPPINGS,
  INITIAL_FIELD_FORMATS,
  INITIAL_ID_RULES,
  INITIAL_WORKFLOW_STAGES,
} from '../data/gslData';
import { GslTabId } from '../types/gsl';

interface SecondaryTabsProps {
  activeTab: Exclude<GslTabId, 'Property'>;
  selectedGslType: string;
  selectedBranch: string;
  onMarkDirty: () => void;
}

export const SecondaryTabs: React.FC<SecondaryTabsProps> = ({
  activeTab,
  selectedGslType,
  selectedBranch,
  onMarkDirty,
}) => {
  const [idRules, setIdRules] = useState(INITIAL_ID_RULES);
  const [stages, setStages] = useState(INITIAL_WORKFLOW_STAGES);
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNT_MAPPINGS);
  const [fieldFormats, setFieldFormats] = useState(INITIAL_FIELD_FORMATS);

  const [preferences, setPreferences] = useState({
    enableQuickAdd: true,
    defaultCurrency: 'ETB',
    autoFocusCodeOnNew: false,
    gridPageSize: 50,
    confirmBeforeDelete: true,
  });

  const [valueFactors, setValueFactors] = useState([
    { id: 'vf-1', factorName: 'Wholesale Tier A', multiplier: 0.92, basis: 'Base Selling Price', active: true },
    { id: 'vf-2', factorName: 'Distributor Margin', multiplier: 0.85, basis: 'Base Selling Price', active: true },
    { id: 'vf-3', factorName: 'Peak Season Markup', multiplier: 1.08, basis: 'Landed Cost', active: false },
  ]);

  const [distributions, setDistributions] = useState([
    { id: 'd-1', channel: 'Head Office ERP', syncMode: 'Real-time', priority: 1, enabled: true },
    { id: 'd-2', channel: 'Bole POS Terminals', syncMode: 'Every 5 min', priority: 2, enabled: true },
    { id: 'd-3', channel: 'Merkato Warehouse Handhelds', syncMode: 'Hourly Batch', priority: 3, enabled: true },
    { id: 'd-4', channel: 'B2B Commerce Portal', syncMode: 'Manual Publish', priority: 4, enabled: false },
  ]);

  if (activeTab === 'Id Setting') {
    return (
      <div className="bg-white border border-zinc-200/90 rounded-[4px] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-100 flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-zinc-950">ID Generation Rules</h2>
            <p className="text-[12.5px] text-zinc-500 mt-0.5">
              Automatic numbering sequences for {selectedGslType || 'GSL -Item'} across{' '}
              {selectedBranch || 'all branches'}.
            </p>
          </div>
          <span className="font-mono text-[12px] text-zinc-500 tabular-nums">
            Preview: ITM-001001
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 text-[12px] font-medium text-zinc-500 bg-zinc-50/50">
                <th className="py-2.5 px-5">Prefix</th>
                <th className="py-2.5 px-4">Separator</th>
                <th className="py-2.5 px-4 text-right">Digit Length</th>
                <th className="py-2.5 px-4 text-right">Start Sequence</th>
                <th className="py-2.5 px-4 text-right">Auto Increment</th>
                <th className="py-2.5 px-5 text-right">Include Branch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-[13px]">
              {idRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-zinc-50/70 transition-colors">
                  <td className="py-2.5 px-5">
                    <input
                      type="text"
                      value={rule.prefix}
                      onChange={(e) => {
                        onMarkDirty();
                        setIdRules((prev) =>
                          prev.map((r) =>
                            r.id === rule.id ? { ...r, prefix: e.target.value } : r,
                          ),
                        );
                      }}
                      className="w-20 h-7 px-2 rounded border border-zinc-200 font-mono text-[12.5px] focus:border-teal-700 focus:outline-none"
                    />
                  </td>
                  <td className="py-2.5 px-4 font-mono text-zinc-600">{rule.separator}</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-zinc-800">
                    {rule.length}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-zinc-800">
                    {rule.startFrom}
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onMarkDirty();
                        setIdRules((prev) =>
                          prev.map((r) =>
                            r.id === rule.id
                              ? { ...r, autoIncrement: !r.autoIncrement }
                              : r,
                          ),
                        );
                      }}
                      className={`font-mono text-[12px] ${
                        rule.autoIncrement ? 'text-teal-700 font-medium' : 'text-zinc-400'
                      }`}
                    >
                      {rule.autoIncrement ? 'True' : 'False'}
                    </button>
                  </td>
                  <td className="py-2.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onMarkDirty();
                        setIdRules((prev) =>
                          prev.map((r) =>
                            r.id === rule.id
                              ? { ...r, branchCodeIncluded: !r.branchCodeIncluded }
                              : r,
                          ),
                        );
                      }}
                      className={`font-mono text-[12px] ${
                        rule.branchCodeIncluded ? 'text-teal-700 font-medium' : 'text-zinc-400'
                      }`}
                    >
                      {rule.branchCodeIncluded ? 'True' : 'False'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeTab === 'WorkFlow') {
    return (
      <div className="bg-white border border-zinc-200/90 rounded-[4px] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-100">
          <h2 className="text-[15px] font-semibold text-zinc-950">Document & Item Approval WorkFlow</h2>
          <p className="text-[12.5px] text-zinc-500 mt-0.5">
            Define lifecycle states and authorization roles required for GSL-Item updates.
          </p>
        </div>
        <div className="divide-y divide-zinc-100">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 hover:bg-zinc-50/70 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="font-mono text-[12px] text-zinc-400 tabular-nums w-6">
                  0{stage.order}
                </span>
                <div>
                  <p className="text-[13.5px] font-medium text-zinc-900">{stage.stateName}</p>
                  <p className="text-[12px] text-zinc-500">Assigned role · {stage.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => {
                    onMarkDirty();
                    setStages((prev) =>
                      prev.map((s) =>
                        s.id === stage.id
                          ? { ...s, requiresApproval: !s.requiresApproval }
                          : s,
                      ),
                    );
                  }}
                  className="text-zinc-600 hover:text-zinc-950 transition-colors"
                >
                  Approval:{' '}
                  <span
                    className={`font-mono ${
                      stage.requiresApproval ? 'text-teal-700 font-medium' : 'text-zinc-400'
                    }`}
                  >
                    {stage.requiresApproval ? 'Required' : 'Bypass'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onMarkDirty();
                    setStages((prev) =>
                      prev.map((s) =>
                        s.id === stage.id ? { ...s, autoNotify: !s.autoNotify } : s,
                      ),
                    );
                  }}
                  className="text-zinc-600 hover:text-zinc-950 transition-colors"
                >
                  Notify:{' '}
                  <span
                    className={`font-mono ${
                      stage.autoNotify ? 'text-teal-700 font-medium' : 'text-zinc-400'
                    }`}
                  >
                    {stage.autoNotify ? 'On' : 'Off'}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === 'Account Requirement') {
    return (
      <div className="bg-white border border-zinc-200/90 rounded-[4px] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-100">
          <h2 className="text-[15px] font-semibold text-zinc-950">Account Requirement Mapping</h2>
          <p className="text-[12.5px] text-zinc-500 mt-0.5">
            Chart-of-accounts bindings enforced when posting transactions for this GSL type.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 text-[12px] font-medium text-zinc-500 bg-zinc-50/50">
                <th className="py-2.5 px-5">Account Purpose</th>
                <th className="py-2.5 px-4">GL Code</th>
                <th className="py-2.5 px-4">Account Name</th>
                <th className="py-2.5 px-5 text-right">Mandatory</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-[13px]">
              {accounts.map((acc) => (
                <tr key={acc.id} className="hover:bg-zinc-50/70 transition-colors">
                  <td className="py-3 px-5 font-medium text-zinc-900">{acc.accountPurpose}</td>
                  <td className="py-3 px-4 font-mono text-[12.5px] text-zinc-600 tabular-nums">
                    {acc.glCode}
                  </td>
                  <td className="py-3 px-4 text-zinc-600">{acc.accountName}</td>
                  <td className="py-3 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onMarkDirty();
                        setAccounts((prev) =>
                          prev.map((a) =>
                            a.id === acc.id ? { ...a, required: !a.required } : a,
                          ),
                        );
                      }}
                      className={`font-mono text-[12px] ${
                        acc.required ? 'text-teal-700 font-medium' : 'text-zinc-400'
                      }`}
                    >
                      {acc.required ? 'True' : 'False'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeTab === 'Preferences') {
    const togglePref = (key: 'enableQuickAdd' | 'autoFocusCodeOnNew' | 'confirmBeforeDelete') => {
      onMarkDirty();
      setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
      <div className="bg-white border border-zinc-200/90 rounded-[4px] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-100">
          <h2 className="text-[15px] font-semibold text-zinc-950">Operator Preferences</h2>
          <p className="text-[12.5px] text-zinc-500 mt-0.5">
            Default workspace ergonomics and regional settings for GSL-Item forms.
          </p>
        </div>
        <div className="divide-y divide-zinc-100 text-[13px]">
          <div className="px-5 py-3.5 flex items-center justify-between">
            <div>
              <p className="font-medium text-zinc-900">Enable Quick-Add Item Modal</p>
              <p className="text-[12px] text-zinc-500">Allow inline SKU creation from invoice lines</p>
            </div>
            <button
              type="button"
              onClick={() => togglePref('enableQuickAdd')}
              className={`font-mono text-[12.5px] ${
                preferences.enableQuickAdd ? 'text-teal-700 font-medium' : 'text-zinc-400'
              }`}
            >
              {preferences.enableQuickAdd ? 'True' : 'False'}
            </button>
          </div>
          <div className="px-5 py-3.5 flex items-center justify-between">
            <div>
              <p className="font-medium text-zinc-900">Auto-Focus Code Field on New</p>
              <p className="text-[12px] text-zinc-500">Place cursor directly into SKU input</p>
            </div>
            <button
              type="button"
              onClick={() => togglePref('autoFocusCodeOnNew')}
              className={`font-mono text-[12.5px] ${
                preferences.autoFocusCodeOnNew ? 'text-teal-700 font-medium' : 'text-zinc-400'
              }`}
            >
              {preferences.autoFocusCodeOnNew ? 'True' : 'False'}
            </button>
          </div>
          <div className="px-5 py-3.5 flex items-center justify-between">
            <div>
              <p className="font-medium text-zinc-900">Default Grid Page Size</p>
              <p className="text-[12px] text-zinc-500">Rows loaded per Document Browser request</p>
            </div>
            <select
              value={preferences.gridPageSize}
              onChange={(e) => {
                onMarkDirty();
                setPreferences((prev) => ({
                  ...prev,
                  gridPageSize: Number(e.target.value),
                }));
              }}
              className="h-8 px-2.5 rounded-md border border-zinc-200 font-mono text-[12.5px] tabular-nums bg-white"
            >
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={250}>250</option>
            </select>
          </div>
          <div className="px-5 py-3.5 flex items-center justify-between">
            <div>
              <p className="font-medium text-zinc-900">Default Functional Currency</p>
              <p className="text-[12px] text-zinc-500">Primary valuation currency for item pricing</p>
            </div>
            <select
              value={preferences.defaultCurrency}
              onChange={(e) => {
                onMarkDirty();
                setPreferences((prev) => ({
                  ...prev,
                  defaultCurrency: e.target.value,
                }));
              }}
              className="h-8 px-2.5 rounded-md border border-zinc-200 font-mono text-[12.5px] bg-white"
            >
              <option value="ETB">ETB</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'Value Factor Definition') {
    return (
      <div className="bg-white border border-zinc-200/90 rounded-[4px] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-100">
          <h2 className="text-[15px] font-semibold text-zinc-950">Value Factor Definition</h2>
          <p className="text-[12.5px] text-zinc-500 mt-0.5">
            Coefficient multipliers applied across pricing tiers and cost recalculations.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 text-[12px] font-medium text-zinc-500 bg-zinc-50/50">
                <th className="py-2.5 px-5">Factor Name</th>
                <th className="py-2.5 px-4">Calculation Basis</th>
                <th className="py-2.5 px-4 text-right">Multiplier</th>
                <th className="py-2.5 px-5 text-right">Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-[13px]">
              {valueFactors.map((vf) => (
                <tr key={vf.id} className="hover:bg-zinc-50/70 transition-colors">
                  <td className="py-3 px-5 font-medium text-zinc-900">{vf.factorName}</td>
                  <td className="py-3 px-4 text-zinc-600">{vf.basis}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-zinc-800">
                    {vf.multiplier.toFixed(2)}x
                  </td>
                  <td className="py-3 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onMarkDirty();
                        setValueFactors((prev) =>
                          prev.map((item) =>
                            item.id === vf.id ? { ...item, active: !item.active } : item,
                          ),
                        );
                      }}
                      className={`font-mono text-[12px] ${
                        vf.active ? 'text-teal-700 font-medium' : 'text-zinc-400'
                      }`}
                    >
                      {vf.active ? 'True' : 'False'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeTab === 'Field Format') {
    return (
      <div className="bg-white border border-zinc-200/90 rounded-[4px] overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-100">
          <h2 className="text-[15px] font-semibold text-zinc-950">Field Format & Visibility</h2>
          <p className="text-[12.5px] text-zinc-500 mt-0.5">
            Customize column captions, display masks, and visibility inside GSL-Item views.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 text-[12px] font-medium text-zinc-500 bg-zinc-50/50">
                <th className="py-2.5 px-5 text-right w-14">Order</th>
                <th className="py-2.5 px-4">System Field</th>
                <th className="py-2.5 px-4">Display Caption</th>
                <th className="py-2.5 px-4">Format Mask</th>
                <th className="py-2.5 px-5 text-right">Visible</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-[13px]">
              {fieldFormats.map((ff) => (
                <tr key={ff.id} className="hover:bg-zinc-50/70 transition-colors">
                  <td className="py-3 px-5 text-right font-mono text-[12px] text-zinc-400 tabular-nums">
                    {ff.order}
                  </td>
                  <td className="py-3 px-4 font-mono text-[12.5px] text-zinc-800">{ff.fieldName}</td>
                  <td className="py-3 px-4">
                    <input
                      type="text"
                      value={ff.caption}
                      onChange={(e) => {
                        onMarkDirty();
                        setFieldFormats((prev) =>
                          prev.map((row) =>
                            row.id === ff.id ? { ...row, caption: e.target.value } : row,
                          ),
                        );
                      }}
                      className="h-7 px-2 rounded border border-transparent hover:border-zinc-200 focus:border-teal-700 focus:outline-none text-[13px] text-zinc-800"
                    />
                  </td>
                  <td className="py-3 px-4 font-mono text-[12px] text-zinc-500">{ff.formatMask}</td>
                  <td className="py-3 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onMarkDirty();
                        setFieldFormats((prev) =>
                          prev.map((row) =>
                            row.id === ff.id ? { ...row, visible: !row.visible } : row,
                          ),
                        );
                      }}
                      className={`font-mono text-[12px] ${
                        ff.visible ? 'text-teal-700 font-medium' : 'text-zinc-400'
                      }`}
                    >
                      {ff.visible ? 'True' : 'False'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16 }}
      className="bg-white border border-zinc-200/90 rounded-[4px] overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-zinc-100">
        <h2 className="text-[15px] font-semibold text-zinc-950">Distribution & Sync Channels</h2>
        <p className="text-[12.5px] text-zinc-500 mt-0.5">
          Control how GSL-Item definitions propagate to branch terminals and external nodes.
        </p>
      </div>
      <div className="divide-y divide-zinc-100">
        {distributions.map((dist) => (
          <div
            key={dist.id}
            className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-zinc-50/70 transition-colors"
          >
            <div>
              <p className="text-[13.5px] font-medium text-zinc-900">{dist.channel}</p>
              <p className="text-[12px] text-zinc-500">
                Cadence · {dist.syncMode} · Priority {dist.priority}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onMarkDirty();
                setDistributions((prev) =>
                  prev.map((d) =>
                    d.id === dist.id ? { ...d, enabled: !d.enabled } : d,
                  ),
                );
              }}
              className={`font-mono text-[12.5px] ${
                dist.enabled ? 'text-teal-700 font-medium' : 'text-zinc-400'
              }`}
            >
              {dist.enabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
