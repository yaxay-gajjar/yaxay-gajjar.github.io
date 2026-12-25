export const profile = {
  name: 'Yaxay Gajjar',
  legalName: 'Yaxay B. Gajjar',
  location: 'Surat, India',
  region: 'Gujarat & Maharashtra',
  headline: 'Building HR systems that scale multi-company groups.',
  lead:
    'Group CHRO at AtomSource Industries and founder of PeopleAxis Advisory. The work is practical: joining, payroll, hiring, and statutory compliance that a multi-unit business can run every day.',
  summary:
    'Human resources leader with 14+ years across manufacturing, real estate, retail, and technology. Current work covers group HR at AtomSource Industries and independent advisory through PeopleAxis.',
  specialism:
    'HR strategy, workforce planning, talent acquisition, employee relations, performance management, HR operations, statutory compliance, HR policies, HRIS, and employee engagement.',
}

export const contacts = {
  chroEmail: 'yaxay.chro@atomsource.com',
  advisoryEmail: 'peopleaxisadvisory@gmail.com',
  chroPhone: '+91 97264 71713',
  advisoryPhone: '+91 97141 71713',
  chroPhoneHref: 'tel:+919726471713',
  advisoryPhoneHref: 'tel:+919714171713',
  whatsapp: 'https://wa.me/919714171713',
  linkedin: 'https://www.linkedin.com/in/yaxay-b-gajjar-7442921a6/',
  peopleAxisLinkedin: 'https://www.linkedin.com/company/peopleaxis-advisory/',
}

export const proof = [
  { value: '14+ years', label: 'HR leadership' },
  { value: '5 verticals', label: 'ASI · ASM · ASB · ASAM · ASCE' },
  { value: 'Zero findings', label: 'PF, ESIC & labour-law audits' },
  { value: '30% faster', label: 'Hiring at Elysium.India' },
]

export const verticals = [
  { code: 'ASI', name: 'AtomSource Industries' },
  { code: 'ASM', name: 'AtomSource Motion' },
  { code: 'ASB', name: 'AtomSource Biotech' },
  { code: 'ASAM', name: 'AtomSource Advanced Materials' },
  { code: 'ASCE', name: 'AtomSource Cell Energy' },
]

export type CaseStudy = {
  id: string
  org: string
  title: string
  problem: string
  outcome: string
  tags: string[]
  stages: { step: string; title: string; detail: string }[]
}

export const cases: CaseStudy[] = [
  {
    id: 'onboarding',
    org: 'AtomSource Group',
    title: '5-Vertical Onboarding Automation',
    problem:
      'A multi-vertical group cannot run joining on scattered spreadsheets. Each unit needs the same identity, document, and access standard from the first public intake.',
    outcome:
      'Joiners across Industries, Motion, Biotech, Advanced Materials, and Cell Energy enter one intake path, receive a unique employee code, and land in a complete joining file before they are marked active.',
    tags: ['ASI', 'ASM', 'ASB', 'ASAM', 'ASCE'],
    stages: [
      {
        step: '01',
        title: 'Public intake',
        detail:
          'Candidates and joiners enter through a public intake path covering AtomSource Industries, Motion, Biotech, Advanced Materials, and Cell Energy.',
      },
      {
        step: '02',
        title: 'Validation and employee code',
        detail:
          'The joiner record is checked, then an Employee Code is generated in the pattern Prefix/Initials/0001, unique to the vertical and the person.',
      },
      {
        step: '03',
        title: 'PDF document vault',
        detail:
          'Joining documents are written to an auto-PDF vault, so the file is complete before the person is marked active.',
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
    org: 'HGEL & Qbits Energy',
    title: 'Payroll & Odoo ERP Governance',
    problem:
      'Payroll risk appears when attendance, the salary register, and the employee master live in different places. Month-end then becomes reconstruction rather than control.',
    outcome:
      'Heaven Green Energy Ltd and Qbits Energy close payroll on one employee record: attendance reconciled first, then a controlled monthly salary register through Odoo ERP.',
    tags: ['Heaven Green Energy Ltd', 'Qbits Energy', 'Odoo ERP'],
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
          'Missing punches, leave, and master-data gaps are resolved before the salary register is closed.',
      },
      {
        step: '03',
        title: 'Monthly salary register',
        detail:
          'The monthly salary register is governed as a controlled close: one register, one employee master, and a documented payroll outcome.',
      },
      {
        step: '04',
        title: 'Odoo and HR Portal',
        detail:
          'Odoo ERP holds payroll governance while the HR Portal and Master Employee Sheet keep the same employee record available to HR operations.',
      },
    ],
  },
  {
    id: 'screening',
    org: 'Talent Acquisition',
    title: 'WhatsApp Candidate Screening',
    problem:
      'CVs arriving on WhatsApp are easy to lose and hard to compare. Without structured criteria, screening depends on whoever opened the chat last.',
    outcome:
      'Applications enter one intake, are screened against the same criteria, routed to the right HR owner, and remain visible through the hiring pipeline.',
    tags: ['WhatsApp intake', 'Structured screening', 'HR pipeline'],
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
          'Each CV is screened against structured criteria so the first pass is consistent across roles and recruiters.',
      },
      {
        step: '03',
        title: 'Candidate routing',
        detail:
          'Screened candidates are routed to the relevant role and HR owner, with the screening outcome attached to the record.',
      },
      {
        step: '04',
        title: 'Pipeline tracking',
        detail:
          'Every candidate remains visible in the HR pipeline, from intake through screening and onward hiring action.',
      },
    ],
  },
  {
    id: 'statutory',
    org: 'Gujarat & Maharashtra',
    title: 'Multi-State Statutory & Policy Architecture',
    problem:
      'Multi-state operations fail audits when handbooks, PF/ESIC controls, and performance architecture are informal or copied from another site.',
    outcome:
      'Gujarat and Maharashtra handbooks sit on PF, ESIC, and labour-law controls, with KRAs/KPIs and PeopleAxis advisory frameworks making accountability explicit.',
    tags: ['Handbooks', 'PF / ESIC', 'KRA / KPI'],
    stages: [
      {
        step: '01',
        title: 'State handbooks',
        detail:
          'HR handbooks are written for Gujarat and Maharashtra so workplace rules match the state in which people actually work.',
      },
      {
        step: '02',
        title: 'PF, ESIC and labour law',
        detail:
          'PF, ESIC, Factory and Labour Act obligations are mapped into operating controls, with documentation that can be produced at inspection.',
      },
      {
        step: '03',
        title: 'KRA / KPI architecture',
        detail:
          'KRAs, KPIs, and policy frameworks define role accountability so performance management is documented rather than implied.',
      },
      {
        step: '04',
        title: 'Advisory governance',
        detail:
          'PeopleAxis advisory frameworks carry the same policy, compliance, and documentation standard into manufacturing and growth-stage organisations.',
      },
    ],
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Diagnose',
    text: 'Read the current HR foundation: records, payroll inputs, compliance, hiring, and role clarity.',
    detail:
      'Before any new system is drawn, the operating gap is written down. Records, payroll inputs, statutory files, hiring flow, and role clarity are read as they stand in the plant and the office.',
  },
  {
    step: '02',
    title: 'Design',
    text: 'Write the policies, SOPs, KRAs/KPIs, and statutory controls the organisation can operate.',
    detail:
      'The design is practical. Handbooks, joining files, KRAs and KPIs, and PF/ESIC controls are written so a manager and an HR owner can both run them.',
  },
  {
    step: '03',
    title: 'Implement',
    text: 'Put the systems in place with plant and leadership teams, including HRIS and documentation.',
    detail:
      'Policies stay unused unless the floor can follow them. Implementation sits with plant leadership, HR operations, and the HRIS or portal that holds the employee record.',
  },
  {
    step: '04',
    title: 'Operate',
    text: 'Hold the monthly rhythm: joining, attendance, payroll close, hiring, and employee records.',
    detail:
      'HR is judged in the month, not in the handbook. Joining files, attendance, the salary register, and the hiring pipeline need a steady close.',
  },
  {
    step: '05',
    title: 'Govern',
    text: 'Review MIS, audit readiness, and accountability with promoters and senior leadership.',
    detail:
      'The last step is a review with leadership: manpower, compliance files, open grievances, and whether the people system still matches the business.',
  },
]

export const currentRoles = [
  {
    period: 'Oct 2026 – Present',
    role: 'Group CHRO',
    org: 'AtomSource Industries',
    location: 'Surat, Gujarat',
    points: [
      'Leading group-wide HR strategy, workforce planning, and organisational design across five verticals.',
      'Building HR governance, policies, SOPs, and audit-ready statutory and labour-law frameworks.',
      'Driving leadership hiring, onboarding, capability building, KRA/KPI design, HRIS, and HR MIS.',
      'Partnering with promoters and senior leadership on industrial relations and grievance redressal.',
    ],
  },
  {
    period: 'Aug 2019 – Present',
    role: 'Founder',
    org: 'PeopleAxis Advisory',
    location: 'Surat, Gujarat · Independent advisory practice',
    points: [
      'Independent HR advisory for manufacturing units, MSMEs, and growing organisations.',
      'Work covers HR strategy, operations, talent acquisition, statutory compliance, employee relations, performance, policies, HR audit, HRIS, organisation structure, and HR MIS.',
    ],
  },
]

export const career = [
  {
    period: 'Apr 2026 – Sep 2026',
    role: 'Head of Human Resources',
    org: 'Aerowalk International India Pvt Ltd',
    note: 'People strategy, workforce planning, talent acquisition, HRIS, and compliance for a footwear manufacturer.',
  },
  {
    period: 'Apr 2025 – Mar 2026',
    role: 'HR Manager',
    org: 'Aerowalk International India Pvt Ltd',
    note: 'HR leadership covering statutory practice and HR operations. Brands include Aeroblu, Puntoblu, Lilblu, and Aeros.',
  },
  {
    period: 'Earlier engagement',
    role: 'HR Manager',
    org: 'Heaven Green Energy Ltd (HGEL) & Qbits Energy',
    note: 'Payroll governance, attendance reconciliation, and employee-master control in Surat, Gujarat.',
  },
  {
    period: 'Dec 2019 – Mar 2025',
    role: 'Head of HR',
    org: 'Elysium.India',
    note: 'Built HR from scratch. Cut time-to-hire by 30% through structured hiring workflows, role benchmarks, and steady talent pipelines.',
  },
  {
    period: 'Jan 2018 – Nov 2019',
    role: 'AGM HR',
    org: 'SARINE',
    note: 'Job analysis, competency mapping, training needs, performance monitoring, and employee relations.',
  },
  {
    period: 'Nov 2013 – Dec 2017',
    role: 'Assistant Manager HR',
    org: 'Tech Mahindra',
    note: 'Onboarding, employee relations, attendance and payroll coordination, and statutory compliance.',
  },
  {
    period: 'Nov 2012 – Oct 2013',
    role: 'Customer Care Executive',
    org: 'Tech Mahindra',
    note: 'Technical customer care role preceding the HR appointment.',
  },
]

export const organisations = [
  'AtomSource Industries',
  'Heaven Green Energy Ltd.',
  'Aerowalk International',
  'Elysium.India',
  'SARINE',
  'Tech Mahindra',
]

export const education = [
  { credential: 'M.E. in Information Security', school: 'IIT Roorkee' },
  { credential: 'B.Tech in Computer Engineering', school: 'Rajasthan Technical University' },
  { credential: 'Diploma in Computer Engineering', school: 'Haryana' },
]

export const advisory = {
  name: 'PeopleAxis Advisory',
  tagline: 'People · Talent · Process · Compliance · Performance',
  overview:
    'PeopleAxis Advisory is an independent HR and workforce advisory practice supporting manufacturing units, MSMEs, and growing organisations that need structured people systems, compliant operations, and a workforce that can be managed with clear records.',
  approach:
    'The practice works with founders, CXOs, and plant leadership. The work is hands-on: policies, SOPs, KRAs/KPIs, HR systems, and compliance frameworks that a unit can operate after the advisory engagement.',
  who: [
    {
      title: 'Manufacturing units',
      text: 'Factory HR, contract labour, statutory files, and plant leadership that need a written operating rhythm.',
    },
    {
      title: 'MSMEs',
      text: 'Growing firms that have outgrown informal HR and need policies, payroll control, and hiring discipline.',
    },
    {
      title: 'Multi-unit groups',
      text: 'Businesses adding sites or verticals, where joining, identity, and compliance must stay consistent.',
    },
  ],
  services: [
    { title: 'HR strategy and workforce planning', text: 'People plans tied to plant capacity, growth, and leadership structure.' },
    { title: 'HR operations and process structuring', text: 'Documented rhythms for joining, records, payroll inputs, and exits.' },
    { title: 'Talent acquisition', text: 'Role-fit hiring for manufacturing, operations, and leadership positions.' },
    { title: 'Statutory compliance and HR governance', text: 'PF, ESIC, labour law, audits, and inspection readiness.' },
    { title: 'Employee relations', text: 'Factory HR, grievances, and workplace conduct.' },
    { title: 'Performance management', text: 'KRAs, KPIs, and role clarity that managers can run.' },
    { title: 'Policies, SOPs and documentation', text: 'Handbooks, joining files, retention rules, and SOP libraries.' },
    { title: 'HRIS and process digitisation', text: 'HR systems, MIS, and practical automation around the employee lifecycle.' },
  ],
  engagements: [
    {
      title: 'Diagnostic',
      text: 'A structured reading of records, payroll, compliance, hiring, and role clarity before any new system is drawn.',
    },
    {
      title: 'Project',
      text: 'A defined piece of work: policies, a hiring system, HRIS setup, or a statutory architecture for one or more sites.',
    },
    {
      title: 'Ongoing advisory',
      text: 'A standing review of MIS, audits, and people practices for manufacturing and MSME leadership.',
    },
  ],
}

export const moods = [
  { id: 'amber', label: 'Warm Amber' },
  { id: 'boardroom', label: 'Boardroom Neutral' },
  { id: 'studio', label: 'Studio Soft' },
] as const

export type MoodId = (typeof moods)[number]['id']