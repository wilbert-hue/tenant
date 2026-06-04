import customerData from '@/public/data/customer-intelligence-turkey.json'

export interface ColumnGroup {
  label: string
  headerColor: string
  columnColor: string
  columns: string[]
}

export interface PropositionConfig {
  id: number
  title: string
  sheetKey: keyof typeof customerData
  groups: ColumnGroup[]
}

export interface CustomerRow {
  [key: string]: string
}

export interface PropositionData {
  headers: string[]
  rows: CustomerRow[]
}

const CUSTOMER_INFO_COLUMNS = [
  'Customer or Company Name',
  'Business Overview',
  'Tenant Billing Software Exact Customer Type',
  'Tenant Billing Use Case',
  'Annual Revenue in United States Dollars Million or Budget Status',
  'Size and Scale',
]

const CONTACT_COLUMNS = [
  'Relevant Key Contact Person',
  'Role or Designation',
  'Email Address',
  'Phone Number or WhatsApp Number',
  'LinkedIn Profile',
  'Company Website',
]

const BUYING_DRIVERS_COLUMNS = [
  'Tenant Billing Buying Criteria',
  'Tenant Billing Pain Points',
  'Buying Trigger, Digital Maturity, Risk Exposure, and Billing Complexity',
  'Budget Owner',
  'Procurement Model',
]

const PURCHASING_BEHAVIOUR_COLUMNS = [
  'Vendor Selection Criteria',
  'Preferred Engagement Model',
  'Preferred Deployment and Service Model',
  'Preferred Solution Type',
]

const SOLUTION_REQUIREMENTS_COLUMNS = [
  'Integration, Technical, and Service Requirements',
  'Performance Expectations',
  'Solution Requirements Benchmark Summary',
]

const CMI_INSIGHTS_COLUMNS = [
  'Customer to Choose and Additional CMI Notes',
]

export const PROPOSITION_CONFIGS: PropositionConfig[] = [
  {
    id: 1,
    title: 'Proposition 1 - Basic',
    sheetKey: 'Proposition 1 - Basic',
    groups: [
      {
        label: 'Customer Information',
        headerColor: '#E8C4A0',
        columnColor: '#FFF8DC',
        columns: CUSTOMER_INFO_COLUMNS,
      },
      {
        label: 'Contact Details',
        headerColor: '#87CEEB',
        columnColor: '#B0E0E6',
        columns: CONTACT_COLUMNS,
      },
    ],
  },
  {
    id: 2,
    title: 'Proposition 2 - Advance',
    sheetKey: 'Proposition 2 - Advance',
    groups: [
      {
        label: 'Customer Information',
        headerColor: '#E8C4A0',
        columnColor: '#FFF8DC',
        columns: CUSTOMER_INFO_COLUMNS,
      },
      {
        label: 'Contact Details',
        headerColor: '#87CEEB',
        columnColor: '#B0E0E6',
        columns: CONTACT_COLUMNS,
      },
      {
        label: 'Buying Drivers',
        headerColor: '#87CEEB',
        columnColor: '#B0E0E6',
        columns: BUYING_DRIVERS_COLUMNS,
      },
    ],
  },
  {
    id: 3,
    title: 'Proposition 3 - Premium',
    sheetKey: 'Proposition 3 - Premium',
    groups: [
      {
        label: 'Customer Information',
        headerColor: '#E8C4A0',
        columnColor: '#FFF8DC',
        columns: CUSTOMER_INFO_COLUMNS,
      },
      {
        label: 'Contact Details',
        headerColor: '#87CEEB',
        columnColor: '#B0E0E6',
        columns: CONTACT_COLUMNS,
      },
      {
        label: 'Buying Drivers',
        headerColor: '#87CEEB',
        columnColor: '#B0E0E6',
        columns: BUYING_DRIVERS_COLUMNS,
      },
      {
        label: 'Purchasing Behaviour Metrics',
        headerColor: '#9370DB',
        columnColor: '#DDA0DD',
        columns: PURCHASING_BEHAVIOUR_COLUMNS,
      },
      {
        label: 'Solution Requirements',
        headerColor: '#D4A574',
        columnColor: '#DEB887',
        columns: SOLUTION_REQUIREMENTS_COLUMNS,
      },
      {
        label: 'CMI Insights',
        headerColor: '#87CEEB',
        columnColor: '#B0E0E6',
        columns: CMI_INSIGHTS_COLUMNS,
      },
    ],
  },
]

export function getPropositionData(sheetKey: keyof typeof customerData): PropositionData {
  return customerData[sheetKey] as PropositionData
}

export const CUSTOMER_DATABASE_SUBTITLE =
  'Turkey Tenant Billing Software Market — Verified directory and insight on customers across mall owners and operators, mixed-use property owners, large real estate developers, property management firms, technopark and industrial zone operators, student housing and dormitory operators, and utility and sub-metering service providers.'

const LINK_COLUMNS = new Set(['Email Address', 'LinkedIn Profile', 'Company Website'])

export function isLinkColumn(column: string): boolean {
  return LINK_COLUMNS.has(column)
}

export function renderCellLink(column: string, value: string): string | null {
  if (!value || value === 'xx') return null
  if (column === 'Email Address') return `mailto:${value}`
  if (column === 'LinkedIn Profile') {
    return value.startsWith('http') ? value : `https://${value.replace(/^\/\//, '')}`
  }
  if (column === 'Company Website') {
    return value.startsWith('http') ? value : `https://${value}`
  }
  return null
}
