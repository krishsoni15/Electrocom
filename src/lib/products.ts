export interface ProductModule {
  id: string;
  name: string;
  shortDesc: string;
  features: string[];
  version?: string;
  updatedAt?: string;
  sourceUrl: string;
}

export interface Product {
  id: 'easyoffice' | 'easygst' | 'easyacc' | 'easyinvest';
  name: string;
  badge: string;
  type: 'Integrated Suite' | 'Standalone Product' | 'Secondary Product';
  tagline: string;
  summary: string;
  targetCustomers: string[];
  version?: string;
  updatedAt?: string;
  lanSupported: boolean;
  cloudStatus: 'Not confirmed';
  pricingStatus: 'Contact for quote';
  features: string[];
  modules?: ProductModule[];
  industries?: string[];
  compliance?: string[];
  sourceUrl: string;
}

export const COMPANY_INFO = {
  name: 'Electrocom Software Pvt. Ltd.',
  shortName: 'Electrocom',
  certification: 'ISO 9001:2015 Certified',
  experience: '15+ Years',
  reportedProfessionals: '10,000+ Tax Professionals (reported on official site)',
  motto: 'Easy, Effective & Efficient Software',
  address: '505, Sukhsagar Complex, Nr. Hotel Fortune Landmark, Usmanpura Cross Road, Ashram Road, Ahmedabad - 380013, Gujarat (INDIA)',
  phones: ['+91-79-27562400', '+91-79-35014600'],
  emails: {
    software: 'info@easyofficesoftware.com',
    corporate: 'info@electrocom.in',
  },
  websites: {
    corporate: 'https://www.electrocom.in/',
    software: 'https://www.easyofficesoftware.com/',
  },
  disclosure: 'Independent design concept by Krish Soni. Created for demonstration purposes.',
};

export const PRODUCTS: Product[] = [
  {
    id: 'easyoffice',
    name: 'EasyOFFICE',
    badge: 'Flagship Suite',
    type: 'Integrated Suite',
    tagline: 'Complete office management and taxation suite for Chartered Accountants & tax professionals.',
    summary:
      'An integrated taxation platform uniting Income Tax (EasyTAX), TDS & TCS (EasyTDS), Audit e-Filing (EasyAudit), and CMA Data (EasyCMA) with office utilities, XML/JSON import, and multi-user LAN support.',
    targetCustomers: ['Chartered Accountants (CA Firms)', 'Tax Consultants', 'Tax Advocates'],
    version: '26.E.09',
    updatedAt: '10-12-2026',
    lanSupported: true,
    cloudStatus: 'Not confirmed',
    pricingStatus: 'Contact for quote',
    compliance: ['Income Tax Department of India', 'Protean (formerly NSDL)', 'TRACES'],
    features: [
      'Bundled modules: EasyTAX, EasyTDS, EasyAudit & EasyCMA',
      'Income tax computation, self-assessment, advance tax & all ITR forms',
      'AIS, TIS & Form 26AS import plus XML / JSON compatibility',
      'Quarterly eTDS/eTCS returns (24Q, 26Q, 27Q, 27EQ, 24G) & certificates',
      'Company, Tax & Trust Audit e-filing with Schedule III balance sheets',
      'CMA data, MPBF calculation, depreciation charts & financial tools',
      'Backup & Restore, EasyForm, MyInvoice & User Data Access Management',
      'LAN multi-user support across Professional, Prime & Power packages',
    ],
    modules: [
      {
        id: 'easytax',
        name: 'EasyTAX',
        shortDesc: 'Income Tax Return Preparation & e-Filing',
        features: [
          'All ITR forms computation & e-filing',
          'AIS, TIS & Form 26AS import',
          'Chapter VIA deductions, set-off losses, rebates & arrears',
          'Advance tax, self-assessment tax & interest calculations',
        ],
        sourceUrl: 'https://www.easyofficesoftware.com/income-tax-software',
      },
      {
        id: 'easytds',
        name: 'EasyTDS',
        shortDesc: 'TDS & TCS Return Filing & Corrections',
        features: [
          'Quarterly returns: 24Q, 26Q, 27Q, 27EQ & 24G',
          'Certificates: Form 16, 16A & 27D',
          'Correction returns & Excel / Conso / txt import',
          'Bulk PAN verification & analysis reports',
        ],
        sourceUrl: 'https://www.easyofficesoftware.com/tds-filing-software',
      },
      {
        id: 'easyaudit',
        name: 'EasyAudit',
        shortDesc: 'Audit e-Filing & Balance Sheet Generation',
        version: 'A.26.05',
        updatedAt: '28-09-2026',
        features: [
          'Company Audit, Tax Audit & Trust Audit reports',
          'Financial statements as per Schedule III',
          'CARO report preparation',
        ],
        sourceUrl: 'https://www.easyofficesoftware.com/auditsoftware',
      },
      {
        id: 'easycma',
        name: 'EasyCMA',
        shortDesc: 'Credit Monitoring Analysis & Financial Tools',
        features: [
          'CMA data preparation & MPBF statement',
          'Depreciation chart & DFDR tools',
          'Interest, present value & maturity value calculations',
        ],
        sourceUrl: 'https://www.easyofficesoftware.com/cmasoftware',
      },
    ],
    sourceUrl: 'https://www.easyofficesoftware.com/easyofficesoftware',
  },
  {
    id: 'easygst',
    name: 'EasyGST',
    badge: 'Standalone GST',
    type: 'Standalone Product',
    tagline: 'GST return filing, GSTR-2A/2B reconciliation, and ITC tracking in one dashboard.',
    summary:
      'Designed for CAs, tax consultants, and Indian businesses to simplify GST compliance with direct return uploads, automated ITC reconciliation, bulk GSTIN verification, and MIS reports.',
    targetCustomers: ['Chartered Accountants', 'Tax Consultants', 'GST-Registered Businesses'],
    version: '26.G.03',
    updatedAt: '21-12-2026',
    lanSupported: true,
    cloudStatus: 'Not confirmed',
    pricingStatus: 'Contact for quote',
    compliance: ['GST Portal Returns', 'GSTR-2A / GSTR-2B Reconciliation'],
    features: [
      'Prepare & upload GSTR-1, GSTR-3B, GSTR-4, GST CMP-08, GSTR-7, GSTR-9 & GSTR-9C',
      'Reconcile GSTR-2A and GSTR-2B directly with accounting books',
      'Identify invoice mismatches and track ITC eligibility',
      'Bulk GSTIN verification utility',
      'Single-window compliance dashboard with MIS reports',
      'Data backup, restore & LAN multi-user update support',
    ],
    sourceUrl: 'https://www.easyofficesoftware.com/gst-filing-software',
  },
  {
    id: 'easyacc',
    name: 'EasyACC',
    badge: 'Standalone ERP / Accounting',
    type: 'Standalone Product',
    tagline: 'Complete accounting, inventory, and invoicing management for growing businesses.',
    summary:
      'Widely used by SMEs, traders, retailers, dealers, distributors, and manufacturing units to streamline billing, stock control, cash/cheque management, payment reminders, and annual financial statements.',
    targetCustomers: ['SMEs', 'Traders & Retailers', 'Dealers & Distributors', 'Manufacturing Units'],
    lanSupported: true,
    cloudStatus: 'Not confirmed',
    pricingStatus: 'Contact for quote',
    features: [
      'Sales & purchase billing and invoicing management',
      'Real-time inventory & stock tracking',
      'Cash, cheque management & automated payment reminders',
      'Order management & annual financial statements',
      'Specialized modules for Textile, Garment, Engineering, Job Works, Agency & Travel',
    ],
    industries: ['Textile Industry', 'Garment Industry', 'Engineering Units', 'Job Works', 'Agency Business', 'Travel Agents'],
    sourceUrl: 'https://www.easyofficesoftware.com/easyacc',
  },
  {
    id: 'easyinvest',
    name: 'EasyINVEST',
    badge: 'Secondary Utility',
    type: 'Secondary Product',
    tagline: 'Account and share portfolio management with digital contract note import.',
    summary:
      'Documented on electrocom.in for managing investor stock transactions, demat accounts, dividends, rights, bonuses, and income-tax aligned portfolio records.',
    targetCustomers: ['Investors', 'Portfolio Managers', 'Accountants'],
    lanSupported: false,
    cloudStatus: 'Not confirmed',
    pricingStatus: 'Contact for quote',
    features: [
      'Share & stock portfolio tracking via contract notes',
      'Direct import of digital contract notes',
      'Multiple investor data management',
      'Demat, dividend, split, rights, pledge & bonus tracking',
    ],
    sourceUrl: 'https://www.electrocom.in/easyinvest.htm',
  },
];

export type ComparisonValue = 'Yes' | 'Module' | 'Not confirmed';

export interface ComparisonRow {
  feature: string;
  easyoffice: ComparisonValue;
  easygst: ComparisonValue;
  easyacc: ComparisonValue;
  notes?: string;
}

export const COMPARISON_MATRIX: ComparisonRow[] = [
  { feature: 'Income Tax Return Filing (ITR)', easyoffice: 'Module', easygst: 'Not confirmed', easyacc: 'Not confirmed', notes: 'Via bundled EasyTAX module' },
  { feature: 'TDS / TCS Returns (24Q, 26Q, 27Q, 27EQ)', easyoffice: 'Module', easygst: 'Not confirmed', easyacc: 'Not confirmed', notes: 'Via bundled EasyTDS module' },
  { feature: 'GST Return Filing (GSTR-1, 3B, 9, 9C)', easyoffice: 'Not confirmed', easygst: 'Yes', easyacc: 'Not confirmed' },
  { feature: 'GSTR-2A / 2B Reconciliation & ITC Tracking', easyoffice: 'Not confirmed', easygst: 'Yes', easyacc: 'Not confirmed' },
  { feature: 'Financial Accounting', easyoffice: 'Not confirmed', easygst: 'Not confirmed', easyacc: 'Yes' },
  { feature: 'Inventory & Stock Management', easyoffice: 'Not confirmed', easygst: 'Not confirmed', easyacc: 'Yes' },
  { feature: 'Invoicing & Billing', easyoffice: 'Not confirmed', easygst: 'Not confirmed', easyacc: 'Yes', notes: 'EasyOFFICE includes MyInvoice utility' },
  { feature: 'Audit e-Filing & Schedule III Balance Sheet', easyoffice: 'Module', easygst: 'Not confirmed', easyacc: 'Not confirmed', notes: 'Via bundled EasyAudit module' },
  { feature: 'CMA Data & MPBF Statements', easyoffice: 'Module', easygst: 'Not confirmed', easyacc: 'Not confirmed', notes: 'Via bundled EasyCMA module' },
  { feature: 'MIS & Analysis Reporting', easyoffice: 'Yes', easygst: 'Yes', easyacc: 'Yes' },
  { feature: 'Data Import (Excel / JSON / XML / 26AS)', easyoffice: 'Yes', easygst: 'Yes', easyacc: 'Not confirmed' },
  { feature: 'Multi-user LAN Support', easyoffice: 'Yes', easygst: 'Yes', easyacc: 'Not confirmed', notes: 'Confirmed via LAN update installers' },
  { feature: 'Native Cloud / SaaS Hosting', easyoffice: 'Not confirmed', easygst: 'Not confirmed', easyacc: 'Not confirmed' },
  { feature: 'Backup & Restore Utilities', easyoffice: 'Yes', easygst: 'Yes', easyacc: 'Not confirmed' },
];

