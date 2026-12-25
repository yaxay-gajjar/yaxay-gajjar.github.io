export const portraitSrc = `${import.meta.env.BASE_URL}yaxay-gajjar.png`
export const resumePdf = `${import.meta.env.BASE_URL}Yaxay-Gajjar-CHRO-Resume.pdf`
export const resumeName = 'Yaxay-Gajjar-CHRO-Resume.pdf'

export const identity = {
  name: 'Yaxay Gajjar',
  legalName: 'Yaxay B. Gajjar',
  mark: 'YG',
  title: 'Group CHRO',
  location: 'Surat, Gujarat, India',
  region: 'Gujarat & Maharashtra',
  experience: '14+ years',
  linkedin: 'https://www.linkedin.com/in/yaxay-b-gajjar-7442921a6/',
  peopleAxisLinkedin: 'https://www.linkedin.com/company/peopleaxis-advisory/',
  phones: [
    { display: '+91 97264 71713', tel: '+919726471713', wa: 'https://wa.me/919726471713' },
    { display: '+91 97141 71713', tel: '+919714171713', wa: 'https://wa.me/919714171713' },
  ],
  emails: {
    chro: 'yaxay.chro@atomsource.com',
    advisory: 'peopleaxisadvisory@gmail.com',
  },
} as const

export const hiringNote =
  'At Elysium.India, from December 2019 to March 2025, time-to-hire was cut by 30% by building structured hiring workflows, clear role benchmarks, and steady talent pipelines.'

export const nav = [
  { href: '/', label: 'Home', number: '01' },
  { href: '/about', label: 'About', number: '02' },
  { href: '/portfolio', label: 'Portfolio', number: '03' },
  { href: '/journey', label: 'Journey', number: '04' },
  { href: '/contact', label: 'Contact', number: '05' },
] as const

export const stats = [
  { value: '14', suffix: '+', label: 'Years in HR leadership', note: 'Manufacturing, retail, and technology.' },
  { value: '5', suffix: '', label: 'AtomSource verticals', note: 'ASI, ASM, ASB, ASAM, and ASCE.' },
  { value: '30', suffix: '%', label: 'Faster hiring', note: 'Elysium.India, December 2019 to March 2025.' },
  { value: 'Zero', suffix: '', label: 'Non-compliance findings', note: 'PF, ESIC, and labour-law audits closed.' },
] as const

export const organisations = [
  'AtomSource Industries',
  'Heaven Green Energy Ltd.',
  'Aerowalk International',
  'Elysium.India',
  'SARINE',
  'Tech Mahindra',
] as const

export const verticals = [
  { code: 'ASI', name: 'AtomSource Industries' },
  { code: 'ASM', name: 'AtomSource Motion' },
  { code: 'ASB', name: 'AtomSource Biotech' },
  { code: 'ASAM', name: 'AtomSource Advanced Materials' },
  { code: 'ASCE', name: 'AtomSource Cell Energy' },
] as const

export type CaseStudy = {
  id: string
  number: string
  kicker: string
  title: string
  org: string
  summary: string
  role: string
  year: string
  tags: string[]
  scope: string
  built: string
  outcome: string
  stages: { step: string; title: string; detail: string }[]
}

export const cases: CaseStudy[] = [
  {
    id: 'onboarding',
    number: '01',
    kicker: 'Group HR · Onboarding',
    title: 'Five-vertical onboarding',
    org: 'AtomSource Group',
    summary:
      'Joining for five AtomSource verticals on one identity, document, and access standard.',
    role: 'Group CHRO',
    year: '2026',
    tags: ['ASI', 'ASM', 'ASB', 'ASAM', 'ASCE'],
    scope:
      'Joining for AtomSource Industries (ASI), AtomSource Motion (ASM), AtomSource Biotech (ASB), AtomSource Advanced Materials (ASAM), and AtomSource Cell Energy (ASCE).',
    built:
      'A public intake form, employee-code generation in the form Prefix/Initials/0001, a PDF vault for the joining file, and a master record synchronised between Google Workspace and Microsoft 365.',
    outcome:
      'Each vertical now joins people against the same identity, document, and access standard, instead of keeping a separate joining file.',
    stages: [
      {
        step: '01',
        title: 'Public intake',
        detail:
          'Joiners enter through one intake path covering AtomSource Industries, Motion, Biotech, Advanced Materials, and Cell Energy.',
      },
      {
        step: '02',
        title: 'Employee code',
        detail:
          'The joiner record is checked and an employee code is generated in the form Prefix/Initials/0001, unique to the vertical and the person.',
      },
      {
        step: '03',
        title: 'PDF document vault',
        detail:
          'Joining documents are stored as PDFs in a per-employee vault, so the file is complete before the person is marked active.',
      },
      {
        step: '04',
        title: 'Master record sync',
        detail:
          'The master employee record is synchronised between Google Workspace and Microsoft 365 so identity, mail, and HR master data stay aligned.',
      },
    ],
  },
  {
    id: 'payroll',
    number: '02',
    kicker: 'Payroll · ERP governance',
    title: 'Payroll and Odoo ERP',
    org: 'Heaven Green Energy Ltd and Qbits Energy',
    summary:
      'Monthly payroll closed on one employee record, after attendance is reconciled against the master sheet.',
    role: 'HR operations',
    year: 'Practice',
    tags: ['Heaven Green Energy Ltd', 'Qbits Energy', 'Odoo ERP'],
    scope: 'Monthly payroll for Heaven Green Energy Ltd and Qbits Energy, run through Odoo ERP.',
    built:
      'Attendance is reconciled against the Master Employee Sheet before the salary register is closed. Odoo ERP holds the payroll close, and the HR Portal carries the same employee record.',
    outcome:
      'Attendance, the salary register, the master sheet, and the HR Portal now sit on one employee record for the monthly close.',
    stages: [
      {
        step: '01',
        title: 'Attendance capture',
        detail:
          'Attendance is captured against the Master Employee Sheet so every payable day is tied to a live employee record.',
      },
      {
        step: '02',
        title: 'Attendance reconciliation',
        detail:
          'Attendance is reconciled before the salary register is closed, so missing punches, leave, and master-data gaps are resolved in the same cycle.',
      },
      {
        step: '03',
        title: 'Monthly salary register',
        detail:
          'The monthly salary register is closed as one register, against one employee master, with a documented payroll outcome.',
      },
      {
        step: '04',
        title: 'Odoo and HR Portal',
        detail:
          'Odoo ERP holds payroll governance, while the HR Portal and Master Employee Sheet keep the same employee record available to HR operations.',
      },
    ],
  },
  {
    id: 'screening',
    number: '03',
    kicker: 'Hiring · Screening',
    title: 'WhatsApp candidate screening',
    org: 'Talent acquisition',
    summary:
      'CVs that arrive on WhatsApp enter one screening path and stay visible in the hiring pipeline.',
    role: 'Talent acquisition',
    year: 'Practice',
    tags: ['WhatsApp intake', 'Structured screening', 'Hiring pipeline'],
    scope: 'First-pass screening of candidate CVs that arrive on WhatsApp.',
    built:
      'CV intake from WhatsApp, screening against set criteria, routing to the HR owner for that role, and a pipeline record that stays visible after the first review.',
    outcome:
      'Applications no longer remain in individual chats. Each CV is screened the same way and can be found later in the hiring pipeline.',
    stages: [
      {
        step: '01',
        title: 'CV intake',
        detail:
          'Candidate CVs arriving on WhatsApp are taken into the screening flow, rather than remaining in individual chats.',
      },
      {
        step: '02',
        title: 'Structured screening',
        detail:
          'Each CV is screened against set criteria so the first pass is consistent across roles and recruiters.',
      },
      {
        step: '03',
        title: 'Candidate routing',
        detail:
          'Screened candidates are routed to the relevant role and HR owner, with the screening outcome attached to the record.',
      },
      {
        step: '04',
        title: 'Hiring pipeline',
        detail:
          'Every candidate remains visible in the HR pipeline, from intake through screening and the next hiring action.',
      },
    ],
  },
  {
    id: 'statutory',
    number: '04',
    kicker: 'Compliance · Policy',
    title: 'Multi-state statutory work',
    org: 'Gujarat and Maharashtra',
    summary:
      'State handbooks, PF and ESIC controls, and written role accountability for plants that can be inspected.',
    role: 'HR governance',
    year: 'Practice',
    tags: ['Handbooks', 'PF / ESIC', 'KRA / KPI', 'PeopleAxis Advisory'],
    scope:
      'Statutory and policy work for operations in Gujarat and Maharashtra, including PeopleAxis advisory assignments.',
    built:
      'State handbooks, PF, ESIC, and labour-law control points, KRA and KPI frameworks, and the same documentation standard for PeopleAxis advisory work.',
    outcome:
      'A plant or an inspecting officer can be shown the handbook, the statutory controls, and the role accountability for that site. PF, ESIC, and labour-law audits have been closed with zero non-compliance findings.',
    stages: [
      {
        step: '01',
        title: 'State handbooks',
        detail:
          'HR handbooks are written for Gujarat and Maharashtra so workplace rules match the state in which people actually work.',
      },
      {
        step: '02',
        title: 'PF, ESIC, and labour law',
        detail:
          'PF, ESIC, Factory and Labour Act obligations are mapped into operating controls, with documentation that can be produced at inspection.',
      },
      {
        step: '03',
        title: 'KRA and KPI frameworks',
        detail:
          'KRAs, KPIs, and policy frameworks define role accountability so performance management is written down rather than implied.',
      },
      {
        step: '04',
        title: 'Advisory documentation',
        detail:
          'PeopleAxis advisory work carries the same policy, compliance, and documentation standard into manufacturing units and growing organisations.',
      },
    ],
  },
]

export const leadership = [
  {
    number: '01',
    label: 'Group HR',
    title: 'Make the monthly people work one system.',
    text: 'Joining, records, attendance, payroll inputs, and exit need the same employee identity across every vertical. The work is to write that standard and keep it running.',
    href: '/portfolio/onboarding',
    link: 'Onboarding case study',
  },
  {
    number: '02',
    label: 'Compliance',
    title: 'Keep the statutory file ready to produce.',
    text: 'PF, ESIC, Factory and Labour Act records have to stand up when a plant is inspected. Handbooks and control points are written for the state in which people actually work.',
    href: '/portfolio/statutory',
    link: 'Statutory case study',
  },
  {
    number: '03',
    label: 'Advisory',
    title: 'Hand over systems a plant can run.',
    text: 'PeopleAxis Advisory works with manufacturing units and growing organisations that need written policies, hiring discipline, and a record they can produce later.',
    href: '/about',
    link: 'PeopleAxis practice',
  },
] as const

export const about = {
  summary:
    'Human resources leader with more than fourteen years in manufacturing, real estate, retail, and technology. The work covers the full employee cycle: joining, records, payroll inputs, employee relations, and exit.',
  specialism:
    'The practice covers HR strategy, workforce planning, hiring, employee relations, performance management, HR operations, statutory compliance, policies, HRIS, and employee engagement.',
  highlights: [
    hiringNote,
    'PF, ESIC, and labour-law audits have been closed with zero non-compliance findings.',
    'HR functions have been set up and run so that a plant or a group can produce the right record when it is asked for.',
  ],
}

export const principles = [
  {
    title: 'Write the record before the process grows.',
    text: 'A plant can run informal HR only while the headcount is small. Once units multiply, joining, identity, and statutory files need one written standard.',
  },
  {
    title: 'Close the month on one employee master.',
    text: 'Attendance, leave, and the salary register have to meet the same employee record. Month-end should be a close, not a reconstruction.',
  },
  {
    title: 'Keep hiring visible after the first review.',
    text: 'A CV that arrives on WhatsApp still needs a screening outcome, an owner, and a place in the pipeline.',
  },
  {
    title: 'Make accountability inspectable.',
    text: 'KRAs, KPIs, and handbooks exist so a manager and an inspecting officer can both see who owns the work.',
  },
] as const

export type TimelineItem = {
  period: string
  role: string
  org: string
  location: string
  points: string[]
}

export const career: TimelineItem[] = [
  {
    period: 'Oct 2026 – Present',
    role: 'Group Chief Human Resources Officer (CHRO)',
    org: 'AtomSource Industries',
    location: 'Surat, Gujarat · On-site',
    points: [
      'Leads group-wide HR strategy, workforce planning, and organisation design for multi-unit operations.',
      'Sets policies, SOPs, and statutory compliance covering PF, ESIC, Factory and Labour Acts.',
      'Handles leadership hiring, onboarding, and capability building across corporate and plant teams.',
      'Writes KRA and KPI frameworks so accountability and retention are clear.',
      'Oversees HRIS, HR MIS reporting, and manpower budgeting.',
      'Works with promoters and senior leadership on industrial relations and grievance redressal.',
    ],
  },
  {
    period: 'Aug 2019 – Present',
    role: 'Founder',
    org: 'PeopleAxis Advisory',
    location: 'Surat, Gujarat · Independent advisory practice',
    points: [
      'Independent HR advisory for manufacturing units and growing organisations that need written, compliant people systems.',
      'Covers HR strategy, operations, hiring, statutory compliance, employee relations, performance, policies, HR audit, HRIS, organisation structure, and HR MIS.',
      'Organisations served include Heaven Green Energy Ltd., Aerowalk International India Private Limited, Elysium.India, SARINE, and Tech Mahindra.',
    ],
  },
  {
    period: 'Apr 2026 – Sep 2026',
    role: 'Head of Human Resources',
    org: 'Aerowalk International India Private Limited',
    location: 'Surat, Gujarat · On-site',
    points: [
      'Led people work aligned with business needs, including workforce planning, hiring, organisation design, performance, engagement, and HR operations.',
      'Put HRIS and governance in place, with attention to compliance.',
    ],
  },
  {
    period: 'Apr 2025 – Mar 2026',
    role: 'Human Resources Manager',
    org: 'Aerowalk International India Private Limited',
    location: 'Surat, Gujarat · On-site',
    points: [
      'HR leadership for a footwear manufacturing company (brands: Aeroblu, Puntoblu, Lilblu, Aeros), covering statutory practice and HR systems.',
    ],
  },
  {
    period: 'Dec 2019 – Mar 2025',
    role: 'Head of Human Resources',
    org: 'Elysium.India',
    location: 'Surat, Gujarat · On-site',
    points: [
      'Set up the HR function for a digital printing and sublimation paper manufacturing company.',
      'Wrote HR policies and SOPs, and put an HRIS platform in place.',
      hiringNote,
      'Handled workforce planning, manpower budgeting, and organisation structure as the company expanded.',
      'Ran factory HR operations, including contract labour, safety compliance, and employee relations.',
    ],
  },
  {
    period: 'Jan 2018 – Nov 2019',
    role: 'Assistant General Manager Human Resources',
    org: 'SARINE',
    location: 'Surat, Gujarat · On-site',
    points: [
      'Designed HR systems, including job analysis, competency mapping, and organisation development.',
      'Conducted training needs analysis, ran learning programmes, and put performance monitoring and employee relations in place.',
      'Acted as mediator between employees and management.',
    ],
  },
  {
    period: 'Nov 2013 – Dec 2017',
    role: 'Assistant Manager Human Resources',
    org: 'Tech Mahindra',
    location: 'India',
    points: [
      'Supported onboarding for new joiners and kept employee records in order.',
      'Handled day-to-day employee relations and first-line queries from staff and managers.',
      'Coordinated attendance and payroll inputs with the operations team.',
      'Supported statutory compliance work, including PF and ESIC records.',
    ],
  },
  {
    period: 'Nov 2012 – Oct 2013',
    role: 'Customer Care Executive [Technical]',
    org: 'Tech Mahindra',
    location: 'Ahmedabad · On-site',
    points: ['Full-time technical customer care role preceding the HR appointment.'],
  },
]

export const education = [
  { school: 'IIT Roorkee', credential: 'M.E. in Information Security' },
  { school: 'Rajasthan Technical University', credential: 'B.Tech in Computer Engineering' },
  { school: 'Haryana', credential: 'Diploma in Computer Engineering' },
]

export const advisory = {
  overview:
    'PeopleAxis Advisory is Yaxay Gajjar’s independent HR practice, founded in August 2019. It works with manufacturing units, multi-entity business groups, and growing SMEs in Gujarat and Maharashtra.',
  organisationsServed: [
    'Heaven Green Energy Ltd.',
    'Aerowalk International India Private Limited',
    'Elysium.India',
    'SARINE',
    'Tech Mahindra',
  ],
  services: [
    'HR Audits & Gap Reviews',
    'Statutory Compliance (PF, ESIC, Labour Law)',
    'Policy Architecture & Employee Handbooks',
    'HRIS & Onboarding Systems',
    'Organisation Design & Hiring Process Setup',
  ],
  serves: [
    'Manufacturing units',
    'Multi-entity business groups',
    'Growing SMEs across Gujarat & Maharashtra',
  ],
  engagements: [
    {
      title: 'Diagnostic Audit',
      text: 'A review of records, payroll inputs, statutory files, and hiring practice, with a written list of gaps.',
    },
    {
      title: 'Fixed-Scope Setup',
      text: 'A defined piece of work, such as a handbook, an onboarding file, or a hiring process, handed over ready to run.',
    },
    {
      title: 'Ongoing Advisory Retainer',
      text: 'Regular support on compliance, documentation, and people operations after the first setup is in place.',
    },
  ],
}

export const journeyMarks = [
  { year: '2012', label: 'Customer care, Tech Mahindra' },
  { year: '2013', label: 'HR appointment, Tech Mahindra' },
  { year: '2018', label: 'AGM HR, SARINE' },
  { year: '2019', label: 'PeopleAxis founded' },
  { year: '2026', label: 'Group CHRO, AtomSource' },
] as const
