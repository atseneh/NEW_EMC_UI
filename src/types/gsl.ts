export type PropertyValueType = 'boolean' | 'string' | 'select' | 'path' | 'number';

export interface GslProperty {
  id: string;
  key: string;
  label: string;
  value: string | boolean | number;
  defaultValue: string | boolean | number;
  type: PropertyValueType;
  options?: string[];
  context: string;
  description: string;
}

export interface PropertyGroup {
  id: string;
  name: string;
  properties: GslProperty[];
}

export type GslTabId =
  | 'Property'
  | 'Id Setting'
  | 'WorkFlow'
  | 'Account Requirement'
  | 'Preferences'
  | 'Value Factor Definition'
  | 'Field Format'
  | 'Distribution';

export interface SidebarSection {
  id: string;
  label: string;
  children: {
    id: string;
    label: string;
    breadcrumb: string;
  }[];
}

export interface RelationItem {
  id: string;
  relationType: string;
  targetGsl: string;
  cardinality: string;
  mandatory: boolean;
}

export interface ReferenceTemplate {
  id: string;
  name: string;
  gslType: string;
  branch: string;
  updatedAt: string;
  overrides: Record<string, string | boolean | number>;
}

export interface IdRule {
  id: string;
  prefix: string;
  separator: string;
  length: number;
  startFrom: number;
  autoIncrement: boolean;
  branchCodeIncluded: boolean;
}

export interface WorkflowStage {
  id: string;
  order: number;
  stateName: string;
  role: string;
  requiresApproval: boolean;
  autoNotify: boolean;
}

export interface AccountMapping {
  id: string;
  accountPurpose: string;
  glCode: string;
  accountName: string;
  required: boolean;
}

export interface FieldFormatRule {
  id: string;
  fieldName: string;
  visible: boolean;
  caption: string;
  formatMask: string;
  order: number;
}
