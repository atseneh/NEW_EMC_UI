import {
  AccountMapping,
  FieldFormatRule,
  GslTabId,
  IdRule,
  PropertyGroup,
  ReferenceTemplate,
  RelationItem,
  SidebarSection,
  WorkflowStage,
} from '../types/gsl';

export const SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    id: 'gsl',
    label: 'GSL',
    children: [
      { id: 'gsl-item', label: 'GSL -Item', breadcrumb: 'Home > gSL' },
      { id: 'gsl-person', label: 'GSL -Person', breadcrumb: 'Home > gSL > Person' },
      { id: 'gsl-organization', label: 'GSL -Organization', breadcrumb: 'Home > gSL > Organization' },
      { id: 'gsl-fixed-asset', label: 'GSL -Fixed Asset', breadcrumb: 'Home > gSL > Fixed Asset' },
    ],
  },
  {
    id: 'subsystems',
    label: 'Subsystems',
    children: [
      { id: 'sub-inventory', label: 'Inventory & Stock', breadcrumb: 'Home > Subsystems > Inventory' },
      { id: 'sub-sales', label: 'Sales & POS', breadcrumb: 'Home > Subsystems > Sales' },
      { id: 'sub-procurement', label: 'Procurement', breadcrumb: 'Home > Subsystems > Procurement' },
    ],
  },
  {
    id: 'devices',
    label: 'Devices',
    children: [
      { id: 'dev-pos', label: 'POS Terminals', breadcrumb: 'Home > Devices > POS' },
      { id: 'dev-printer', label: 'Fiscal Printers', breadcrumb: 'Home > Devices > Printers' },
      { id: 'dev-scanner', label: 'Barcode Scanners', breadcrumb: 'Home > Devices > Scanners' },
    ],
  },
  {
    id: 'system-setting',
    label: 'System Setting',
    children: [
      { id: 'sys-company', label: 'Company Profile', breadcrumb: 'Home > System Setting > Company' },
      { id: 'sys-security', label: 'Role & Access', breadcrumb: 'Home > System Setting > Security' },
      { id: 'sys-fiscal', label: 'Fiscal Periods', breadcrumb: 'Home > System Setting > Fiscal' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    children: [
      { id: 'tool-import', label: 'Data Migration', breadcrumb: 'Home > Tools > Migration' },
      { id: 'tool-audit', label: 'Audit Diagnostics', breadcrumb: 'Home > Tools > Diagnostics' },
    ],
  },
];

export const GSL_TABS: GslTabId[] = [
  'Property',
  'Id Setting',
  'WorkFlow',
  'Account Requirement',
  'Preferences',
  'Value Factor Definition',
  'Field Format',
  'Distribution',
];

export const GSL_TYPES: string[] = [
  'Item',
  'Consumable Item',
  'Finished Goods',
  'Raw Material',
  'Service Item',
  'Spare Part',
];

export const BRANCHES: string[] = [
  'Head Office — Red Cloud ICT',
  'Bole Main Branch',
  'Merkato Distribution Hub',
  'Kazanchis Operations Center',
  'Central Warehouse 01',
];

export const INITIAL_PROPERTY_GROUPS: PropertyGroup[] = [
  {
    id: 'document-browser',
    name: 'Document Browser',
    properties: [
      {
        id: 'default-document',
        key: 'Default Document',
        label: 'Default Document',
        value: 'Daily',
        defaultValue: 'Daily',
        type: 'select',
        options: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly', 'All'],
        context: 'Gsl Setting',
        description:
          'Sets the default time-window filter applied when opening the Document Browser for GSL-Item records.',
      },
      {
        id: 'doc-browser-url',
        key: 'Document Browser Library URL',
        label: 'Document Browser Library URL',
        value: '\\\\server..',
        defaultValue: '\\\\server..',
        type: 'path',
        context: 'Gsl Setting',
        description:
          'UNC network share or repository path where attached item specifications, sheets, and media documents are stored.',
      },
      {
        id: 'enable-group-panel',
        key: 'Enable Group panel',
        label: 'Enable Group panel',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Gsl Setting',
        description:
          'Displays the drag-and-drop column grouping bar above the GSL-Item browser grid.',
      },
      {
        id: 'lock-code-field',
        key: 'lock Code Field',
        label: 'lock Code Field',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Gsl Setting',
        description:
          'Prevents manual editing of the system-assigned GSL Item Code after initial creation.',
      },
      {
        id: 'lock-bioid-field',
        key: 'lock BioId Field',
        label: 'lock BioId Field',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Gsl Setting',
        description:
          'Locks the biometric or hardware-linked identifier field from modification in standard editing workflows.',
      },
      {
        id: 'enable-search-bar',
        key: 'Enable Search bar',
        label: 'Enable Search bar',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Gsl Setting',
        description:
          'Shows an inline quick-search toolbar above the Document Browser grid for rapid SKU and description lookup.',
      },
      {
        id: 'enable-filter',
        key: 'Enable Filter',
        label: 'Enable Filter',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Gsl Setting',
        description:
          'Enables per-column filter popovers and conditional expression builders on item grid headers.',
      },
      {
        id: 'enable-field-search',
        key: 'Enable Field search',
        label: 'Enable Field search',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Gsl Setting',
        description:
          'Activates incremental typing search within individual grid columns when navigating GSL-Item records.',
      },
    ],
  },
  {
    id: 'general-setting',
    name: 'General Setting',
    properties: [
      {
        id: 'allow-duplicate-name',
        key: 'Allow Duplicate Name',
        label: 'Allow Duplicate Name',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Gsl Setting',
        description:
          'Permits multiple GSL-Item entries to share the same display name when differentiated by Item Code.',
      },
      {
        id: 'default-uom',
        key: 'Default Unit of Measure',
        label: 'Default Unit of Measure',
        value: 'PCS',
        defaultValue: 'PCS',
        type: 'select',
        options: ['PCS', 'KG', 'BOX', 'LTR', 'SET', 'MTR'],
        context: 'Gsl Setting',
        description:
          'Pre-populates the base inventory unit of measure when creating a new GSL-Item record.',
      },
      {
        id: 'track-batch-number',
        key: 'Enable Batch Tracking',
        label: 'Enable Batch Tracking',
        value: true,
        defaultValue: true,
        type: 'boolean',
        context: 'Gsl Setting',
        description:
          'Requires lot or batch numbers during stock receiving, transfer, and point-of-sale dispatch.',
      },
      {
        id: 'enforce-tax-category',
        key: 'Default Tax Classification',
        label: 'Default Tax Classification',
        value: 'VAT 15%',
        defaultValue: 'VAT 15%',
        type: 'select',
        options: ['VAT 15%', 'Exempt', 'Zero Rated', 'Withholding 2%'],
        context: 'Gsl Setting',
        description:
          'Assigns the default fiscal tax template applied to items of this GSL classification.',
      },
    ],
  },
  {
    id: 'label-printing',
    name: 'Label Printing',
    properties: [
      {
        id: 'label-template',
        key: 'Default Label Template',
        label: 'Default Label Template',
        value: 'Thermal 50x25mm',
        defaultValue: 'Thermal 50x25mm',
        type: 'select',
        options: ['Thermal 50x25mm', 'Thermal 40x30mm', 'A4 Sheet 24-up', 'Shelf Edge Tag'],
        context: 'Label Configuration',
        description:
          'Selects the report layout template dispatched to barcode label printers.',
      },
      {
        id: 'print-on-save',
        key: 'Auto Print Barcode On Save',
        label: 'Auto Print Barcode On Save',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Label Configuration',
        description:
          'Automatically queues a label print job whenever a new item SKU is saved.',
      },
      {
        id: 'default-copies',
        key: 'Default Print Copies',
        label: 'Default Print Copies',
        value: 1,
        defaultValue: 1,
        type: 'number',
        context: 'Label Configuration',
        description:
          'Number of barcode labels generated per print action unless overridden by the operator.',
      },
    ],
  },
  {
    id: 'location-setting',
    name: 'Location Setting',
    properties: [
      {
        id: 'enforce-bin-location',
        key: 'Enforce Bin Location',
        label: 'Enforce Bin Location',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Location Setting',
        description:
          'Requires aisle and shelf bin assignment before item stock can be committed to a warehouse.',
      },
      {
        id: 'allow-negative-balance',
        key: 'Allow Negative Balance',
        label: 'Allow Negative Balance',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Location Setting',
        description:
          'Controls whether stock-out transactions can proceed when on-hand quantity reaches zero.',
      },
      {
        id: 'default-store',
        key: 'Default Store Code',
        label: 'Default Store Code',
        value: 'STR-MAIN-01',
        defaultValue: 'STR-MAIN-01',
        type: 'string',
        context: 'Location Setting',
        description:
          'Primary store identifier bound to newly registered items in the selected branch.',
      },
    ],
  },
  {
    id: 'log-setting',
    name: 'Log Setting',
    properties: [
      {
        id: 'audit-trail',
        key: 'Enable Audit Trail',
        label: 'Enable Audit Trail',
        value: true,
        defaultValue: true,
        type: 'boolean',
        context: 'Security & Audit',
        description:
          'Records user identity, timestamp, and before/after field values for every GSL-Item edit.',
      },
      {
        id: 'log-price-changes',
        key: 'Log Price Revisions',
        label: 'Log Price Revisions',
        value: true,
        defaultValue: true,
        type: 'boolean',
        context: 'Security & Audit',
        description:
          'Maintains an immutable history of cost and retail price updates for financial reconciliation.',
      },
      {
        id: 'retention-days',
        key: 'Log Retention Days',
        label: 'Log Retention Days',
        value: 365,
        defaultValue: 365,
        type: 'number',
        context: 'Security & Audit',
        description:
          'Minimum number of days audit log entries are preserved before archival.',
      },
    ],
  },
  {
    id: 'mobile-setting',
    name: 'Mobile Setting',
    properties: [
      {
        id: 'sync-mobile-pos',
        key: 'Sync To Mobile POS',
        label: 'Sync To Mobile POS',
        value: true,
        defaultValue: true,
        type: 'boolean',
        context: 'Mobile Synchronization',
        description:
          'Includes this GSL-Item schema in incremental payloads pushed to field sales and mobile POS devices.',
      },
      {
        id: 'enable-qr-lookup',
        key: 'Enable Mobile QR Lookup',
        label: 'Enable Mobile QR Lookup',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Mobile Synchronization',
        description:
          'Allows handheld terminals to scan 2D QR codes containing embedded batch and expiry metadata.',
      },
    ],
  },
  {
    id: 'price-formula-setting',
    name: 'Price Formula Setting',
    properties: [
      {
        id: 'margin-mode',
        key: 'Margin Calculation Mode',
        label: 'Margin Calculation Mode',
        value: 'Markup on Cost',
        defaultValue: 'Markup on Cost',
        type: 'select',
        options: ['Markup on Cost', 'Gross Margin %', 'Fixed Tiered Price'],
        context: 'Pricing Engine',
        description:
          'Determines the arithmetic formula used to derive selling price from landed unit cost.',
      },
      {
        id: 'tax-inclusive',
        key: 'Tax Inclusive Default Price',
        label: 'Tax Inclusive Default Price',
        value: false,
        defaultValue: false,
        type: 'boolean',
        context: 'Pricing Engine',
        description:
          'Specifies whether entered list prices already include statutory VAT/sales tax.',
      },
      {
        id: 'rounding-precision',
        key: 'Decimal Precision',
        label: 'Decimal Precision',
        value: 2,
        defaultValue: 2,
        type: 'number',
        context: 'Pricing Engine',
        description:
          'Number of fractional digits retained when calculating unit prices and discounts.',
      },
    ],
  },
];

export const INITIAL_RELATIONS: RelationItem[] = [
  { id: 'rel-1', relationType: 'Parent Category', targetGsl: 'GSL - Category', cardinality: 'Many-to-One', mandatory: true },
  { id: 'rel-2', relationType: 'Primary Supplier', targetGsl: 'GSL - Organization', cardinality: 'Many-to-Many', mandatory: false },
  { id: 'rel-3', relationType: 'Alternate UoM', targetGsl: 'GSL - Unit Conversion', cardinality: 'One-to-Many', mandatory: false },
  { id: 'rel-4', relationType: 'Tax Rule', targetGsl: 'System - Tax Schedule', cardinality: 'Many-to-One', mandatory: true },
];

export const REFERENCE_TEMPLATES: ReferenceTemplate[] = [
  {
    id: 'ref-retail',
    name: 'Standard Retail POS Preset',
    gslType: 'Item',
    branch: 'Bole Main Branch',
    updatedAt: '2026-11-18',
    overrides: {
      'enable-search-bar': true,
      'enable-filter': true,
      'print-on-save': true,
      'tax-inclusive': true,
    },
  },
  {
    id: 'ref-warehouse',
    name: 'Central Warehouse Strict Control',
    gslType: 'Finished Goods',
    branch: 'Central Warehouse 01',
    updatedAt: '2026-11-24',
    overrides: {
      'lock-code-field': true,
      'enforce-bin-location': true,
      'allow-negative-balance': false,
      'enable-field-search': true,
    },
  },
  {
    id: 'ref-default',
    name: 'CNET Baseline Factory Defaults',
    gslType: 'Item',
    branch: 'Head Office — Red Cloud ICT',
    updatedAt: '2026-10-02',
    overrides: {
      'enable-group-panel': false,
      'lock-code-field': false,
      'lock-bioid-field': false,
      'enable-search-bar': false,
      'enable-filter': false,
      'enable-field-search': false,
    },
  },
];

export const INITIAL_ID_RULES: IdRule[] = [
  { id: 'id-1', prefix: 'ITM', separator: '-', length: 6, startFrom: 1001, autoIncrement: true, branchCodeIncluded: true },
  { id: 'id-2', prefix: 'SRV', separator: '-', length: 5, startFrom: 101, autoIncrement: true, branchCodeIncluded: false },
  { id: 'id-3', prefix: 'AST', separator: '/', length: 6, startFrom: 5000, autoIncrement: true, branchCodeIncluded: true },
];

export const INITIAL_WORKFLOW_STAGES: WorkflowStage[] = [
  { id: 'wf-1', order: 1, stateName: 'Draft Registered', role: 'Inventory Clerk', requiresApproval: false, autoNotify: false },
  { id: 'wf-2', order: 2, stateName: 'Costing Verified', role: 'Finance Analyst', requiresApproval: true, autoNotify: true },
  { id: 'wf-3', order: 3, stateName: 'Approved & Active', role: 'Operations Manager', requiresApproval: true, autoNotify: true },
  { id: 'wf-4', order: 4, stateName: 'Archived / Discontinued', role: 'System Admin', requiresApproval: true, autoNotify: false },
];

export const INITIAL_ACCOUNT_MAPPINGS: AccountMapping[] = [
  { id: 'acc-1', accountPurpose: 'Inventory Asset Account', glCode: '1200-01', accountName: 'Merchandise Inventory', required: true },
  { id: 'acc-2', accountPurpose: 'Cost of Goods Sold', glCode: '5100-00', accountName: 'Direct Cost of Sales', required: true },
  { id: 'acc-3', accountPurpose: 'Sales Revenue Account', glCode: '4000-10', accountName: 'Retail & Wholesale Revenue', required: true },
  { id: 'acc-4', accountPurpose: 'Inventory Adjustment Variance', glCode: '5420-02', accountName: 'Stock Shrinkage & Variance', required: false },
];

export const INITIAL_FIELD_FORMATS: FieldFormatRule[] = [
  { id: 'fmt-1', fieldName: 'Code', visible: true, caption: 'Item Code', formatMask: 'AAA-000000', order: 1 },
  { id: 'fmt-2', fieldName: 'Name', visible: true, caption: 'Item Description', formatMask: 'Title Case', order: 2 },
  { id: 'fmt-3', fieldName: 'BarCode', visible: true, caption: 'EAN-13 Barcode', formatMask: '0000000000000', order: 3 },
  { id: 'fmt-4', fieldName: 'UnitPrice', visible: true, caption: 'Selling Price', formatMask: '#,##0.00', order: 4 },
  { id: 'fmt-5', fieldName: 'BioId', visible: false, caption: 'Hardware Bio ID', formatMask: 'HEX-16', order: 5 },
];

export const HEADER_MESSAGES = [
  { id: 'm1', sender: 'Dawit Bekele', subject: 'Bole Branch GSL-Item sync completed', time: '14m ago', unread: true },
  { id: 'm2', sender: 'Finance Desk', subject: 'Updated GL 1200-01 mapping request', time: '1h ago', unread: true },
  { id: 'm3', sender: 'Warehouse 01', subject: 'Bin enforcement verified for Q4', time: '3h ago', unread: true },
  { id: 'm4', sender: 'System Administrator', subject: 'CNET EMC v7.0.0 release notes', time: 'Yesterday', unread: true },
];

export const HEADER_NOTIFICATIONS = [
  { id: 'n1', title: '10 pending item approvals in Merkato Hub', time: 'Just now' },
  { id: 'n2', title: 'Document Browser library path reachable', time: '25m ago' },
  { id: 'n3', title: 'Fiscal period 2026-Q4 active across 5 branches', time: '2h ago' },
  { id: 'n4', title: 'Nightly backup completed cleanly', time: '6h ago' },
];
