export type ProfileMode = 'chro' | 'advisory'
export type ThemeMode = 'light' | 'dark'
export type CapabilityCategory =
  | 'CHRO Strategy'
  | 'AI & HR Automation'
  | 'Payroll & ERP'
  | 'Compliance & Advisory'

export const portraitSrc = `${import.meta.env.BASE_URL}yaxay-gajjar.png`

export const identity = {
  name: 'Yaxay Gajjar',
  legalName: 'Yaxay B. Gajjar',
  location: 'Surat, Gujarat, India',
  experience: '14+ years',
  linkedin: 'https://www.linkedin.com/in/yaxay-b-gajjar-7442921a6/',
  peopleAxisLinkedin: 'https://www.linkedin.com/company/peopleaxis-advisory/',
  peopleAxisSite: 'https://peopleaxis-advisory-hdvbdpj.gamma.site/peopleaxisadvisory',
  phones: [
    { display: '+91 97264 71713', tel: '+919726471713', wa: 'https://wa.me/919726471713' },
    { display: '+91 97141 71713', tel: '+919714171713', wa: 'https://wa.me/919714171713' },
  ],
  emails: {
    chro: 'yaxay.chro@atomsource.com',
    advisory: 'peopleaxisadvisory@gmail.com',
  },
} as const

export const modeCopy = {
  chro: {
    eyebrow: 'Group CHRO · HR Systems & AI Automation',
    kicker: 'Executive CHRO',
    headline: 'Building the HR operating systems behind multi-company groups.',
    lede: 'Group Chief Human Resources Officer at AtomSource Industries, designing onboarding, payroll governance, AI-assisted screening, and statutory policy end to end.',
    primaryCta: 'Explore HR & AI Systems',
    contactCta: 'Write to the CHRO office',
    emailLabel: 'CHRO office',
    focus: [
      'Group-wide HR strategy, workforce planning, and organisation design',
      'HRIS digitisation, HR MIS, and manpower budgeting',
      'Leadership hiring, onboarding, and capability building',
      'KRA/KPI frameworks, accountability, and retention',
    ],
    engagements: [
      {
        title: 'AtomSource Industries',
        detail: 'Group CHRO · Oct 2026 – Present · Surat',
      },
      {
        title: 'AtomSource Group verticals',
        detail: 'Industries · Motion · Biotech · Advanced Materials · Cell Energy',
      },
      {
        title: 'Heaven Green Energy Ltd & Qbits Energy',
        detail: 'Payroll, Odoo ERP governance, and HR operations',
      },
    ],
  },
  advisory: {
    eyebrow: 'Founder · PeopleAxis Advisory',
    kicker: 'PeopleAxis Advisory',
    headline: 'Structured, compliant, execution-ready people systems for growing organisations.',
    lede: 'Independent HR and workforce advisory practice supporting manufacturing units, MSMEs, and leadership teams — from HR foundations to statutory readiness.',
    primaryCta: 'View advisory practice',
    contactCta: 'Start an advisory conversation',
    emailLabel: 'PeopleAxis Advisory',
    focus: [
      'HR strategy, workforce planning, and organisation structure',
      'Policies, SOPs, KRAs/KPIs, and HR documentation',
      'Factory HR, contract labour, and statutory compliance',
      'Recruitment systems, HRIS, and HR MIS reporting',
    ],
    engagements: [
      {
        title: 'Heaven Green Energy Ltd.',
        detail: 'Key client · HR structure, payroll, and compliance',
      },
      {
        title: 'Aerowalk International India Pvt. Ltd.',
        detail: 'Key client · manufacturing and retail HR',
      },
      {
        title: 'Elysium.India · SARINE · Tech Mahindra',
        detail: 'Key clients named on the PeopleAxis practice record',
      },
    ],
  },
} as const

export const about = {
  summary:
    'Human Resources Leader with 14+ years of experience managing end-to-end HR operations across manufacturing, real estate, retail, and technology environments.',
  specialism:
    'I specialise in HR strategy, workforce planning, talent acquisition, employee relations, performance management, HR operations, statutory compliance, HR policies, HRIS, and employee engagement.',
  highlights: [
    'Reduced time-to-hire by 30% through recruitment process improvement and technology integration.',
    'Maintained zero non-compliance across PF, ESIC, and labour-law audits.',
    'Experienced in managing end-to-end HR functions and supporting business growth through structured people practices.',
  ],
}

export type PipelineStage = {
  id: string
  step: string
  title: string
  summary: string
  detail: string
}

export type SystemRecord = {
  id: string
  number: string
  title: string
  org: string
  tags: string[]
  bullets: string[]
  problem: string
  architecture: string
  impact: string
  pipelineLabel: string
  stages: PipelineStage[]
}

export const systems: SystemRecord[] = [
  {
    id: 'onboarding',
    number: '01',
    title: '5-Vertical Onboarding Automation',
    org: 'AtomSource Group',
    tags: ['Industries', 'Motion', 'Biotech', 'Advanced Materials', 'Cell Energy'],
    bullets: [
      'Public intake for joiners across five verticals',
      'Auto Employee Code generation (`<Prefix>/<Initials>/0001`)',
      'Auto-PDF document vault',
      'Google Workspace ↔ Microsoft 365 Master Sync',
    ],
    problem:
      'A multi-vertical group cannot run joining on scattered spreadsheets. Each unit needs the same identity, document, and access standard from the first public intake.',
    architecture:
      'Public intake feeds validation and Employee Code generation in the form Prefix/Initials/0001. Joining documents are written to an auto-PDF vault, then the master record is synchronised between Google Workspace and Microsoft 365.',
    impact:
      'One onboarding operating system across AtomSource Industries, Motion, Biotech, Advanced Materials, and Cell Energy — with a consistent employee code, a document vault, and a master identity record.',
    pipelineLabel: 'From public intake to master record',
    stages: [
      {
        id: 'intake',
        step: '01',
        title: 'Public intake',
        summary: 'Joiner form across five verticals',
        detail:
          'Candidates and joiners enter through a public intake path covering AtomSource Industries, Motion, Biotech, Advanced Materials, and Cell Energy.',
      },
      {
        id: 'code',
        step: '02',
        title: 'Auto-validation & code gen',
        summary: 'Prefix / Initials / 0001',
        detail:
          'The system validates the joiner record and generates an Employee Code in the pattern <Prefix>/<Initials>/0001, unique to the vertical and the person.',
      },
      {
        id: 'vault',
        step: '03',
        title: 'PDF document vault',
        summary: 'Auto-PDF joining file',
        detail:
          'Onboarding documents are generated as PDFs and stored in a per-employee vault, so the joining file is complete before the person is marked active.',
      },
      {
        id: 'sync',
        step: '04',
        title: 'Master ERP / M365 sync',
        summary: 'Google Workspace ↔ Microsoft 365',
        detail:
          'The master employee record is synchronised between Google Workspace and Microsoft 365 so identity, mail, and HR master data stay aligned.',
      },
    ],
  },
  {
    id: 'payroll',
    number: '02',
    title: 'Payroll & Odoo ERP Governance',
    org: 'HGEL & Qbits Energy',
    tags: ['Heaven Green Energy Ltd', 'Qbits Energy', 'Odoo ERP'],
    bullets: [
      'Monthly salary register control',
      'Attendance reconciliation',
      'Master Employee Sheet integration',
      'HR Portal integration',
    ],
    problem:
      'Payroll risk appears when attendance, the salary register, and the employee master live in different places. Month-end then becomes reconstruction rather than control.',
    architecture:
      'Attendance is reconciled against the Master Employee Sheet. The monthly salary register is governed through Odoo ERP, with the HR Portal carrying the same employee record used for payroll.',
    impact:
      'A controlled monthly payroll cycle for Heaven Green Energy Ltd and Qbits Energy, with attendance, salary register, master sheet, and HR portal held to one employee record.',
    pipelineLabel: 'From attendance to salary register',
    stages: [
      {
        id: 'attendance',
        step: '01',
        title: 'Attendance capture',
        summary: 'Daily muster against the master',
        detail:
          'Attendance is captured against the Master Employee Sheet so every payable day is tied to a live employee record.',
      },
      {
        id: 'reconcile',
        step: '02',
        title: 'Attendance reconciliation',
        summary: 'Exceptions before payroll lock',
        detail:
          'Attendance is reconciled before the salary register is closed, so missing punches, leave, and master-data gaps are resolved in the same cycle.',
      },
      {
        id: 'register',
        step: '03',
        title: 'Monthly salary register',
        summary: 'Controlled payroll close',
        detail:
          'The monthly salary register is governed as a controlled close: one register, one employee master, and a documented payroll outcome.',
      },
      {
        id: 'erp',
        step: '04',
        title: 'Odoo & HR Portal',
        summary: 'ERP governance and portal sync',
        detail:
          'Odoo ERP holds payroll governance while the HR Portal and Master Employee Sheet keep the same employee record available to HR operations.',
      },
    ],
  },
  {
    id: 'screening',
    number: '03',
    title: 'AI-Assisted WhatsApp Candidate Screening',
    org: 'Talent Acquisition',
    tags: ['WhatsApp intake', 'Structured screening', 'HR pipeline'],
    bullets: [
      'Automated CV intake',
      'Structured screening criteria',
      'Candidate routing',
      'HR pipeline tracking',
    ],
    problem:
      'CVs arriving on WhatsApp are easy to lose and hard to compare. Without structured criteria, screening depends on whoever opened the chat last.',
    architecture:
      'Candidate CVs are taken in automatically, screened against structured criteria, routed to the right HR owner, and tracked through the hiring pipeline.',
    impact:
      'A repeatable first-pass screen for inbound WhatsApp applications, with every CV entering the same criteria, routing, and pipeline record. Career recruitment work has already reduced time-to-hire by 30% through process improvement and technology integration.',
    pipelineLabel: 'From WhatsApp CV to hiring pipeline',
    stages: [
      {
        id: 'cv',
        step: '01',
        title: 'Automated CV intake',
        summary: 'WhatsApp applications captured',
        detail:
          'Candidate CVs arriving on WhatsApp are taken into the screening flow automatically, rather than remaining in individual chats.',
      },
      {
        id: 'criteria',
        step: '02',
        title: 'Structured screening',
        summary: 'Criteria applied to every CV',
        detail:
          'Each CV is screened against structured criteria so the first pass is consistent across roles and recruiters.',
      },
      {
        id: 'routing',
        step: '03',
        title: 'Candidate routing',
        summary: 'Right role, right HR owner',
        detail:
          'Screened candidates are routed to the relevant role and HR owner, with the screening outcome attached to the record.',
      },
      {
        id: 'pipeline',
        step: '04',
        title: 'HR pipeline tracking',
        summary: 'Visible hiring status',
        detail:
          'Every candidate remains visible in the HR pipeline, from intake through screening and onward hiring action.',
      },
    ],
  },
  {
    id: 'statutory',
    number: '04',
    title: 'Multi-State Statutory & Policy Architecture',
    org: 'Gujarat & Maharashtra',
    tags: ['Handbooks', 'PF / ESIC', 'KRA / KPI', 'SME Advisory'],
    bullets: [
      'State HR handbooks',
      'Compliance frameworks',
      'PeopleAxis SME Advisory',
      'KRA/KPI and policy architecture',
    ],
    problem:
      'Multi-state operations fail audits when handbooks, PF/ESIC controls, and performance architecture are informal or copied from another site.',
    architecture:
      'Gujarat and Maharashtra handbooks sit on PF, ESIC, and labour-law controls, with KRAs/KPIs and PeopleAxis SME advisory frameworks making accountability explicit.',
    impact:
      'Audit-ready statutory and policy architecture. Across the career record, PF, ESIC, and labour-law audits have been maintained with zero non-compliance.',
    pipelineLabel: 'From state handbook to audit-ready governance',
    stages: [
      {
        id: 'handbook',
        step: '01',
        title: 'State handbooks',
        summary: 'Gujarat & Maharashtra',
        detail:
          'HR handbooks are written for Gujarat and Maharashtra so workplace rules match the state in which people actually work.',
      },
      {
        id: 'statutory',
        step: '02',
        title: 'PF / ESIC / labour law',
        summary: 'Statutory control points',
        detail:
          'PF, ESIC, Factory and Labour Act obligations are mapped into operating controls, with documentation that can be produced at inspection.',
      },
      {
        id: 'kra',
        step: '03',
        title: 'KRA / KPI architecture',
        summary: 'Accountability and performance',
        detail:
          'KRAs, KPIs, and policy frameworks define role accountability so performance management is documented rather than implied.',
      },
      {
        id: 'advisory',
        step: '04',
        title: 'SME advisory governance',
        summary: 'PeopleAxis execution frameworks',
        detail:
          'PeopleAxis SME advisory frameworks carry the same policy, compliance, and documentation standard into manufacturing and growth-stage organisations.',
      },
    ],
  },
]

export const capabilities: { name: string; category: CapabilityCategory; note: string }[] = [
  { name: 'HR Strategy & Workforce Planning', category: 'CHRO Strategy', note: 'Group and plant workforce design' },
  { name: 'Organisational Development', category: 'CHRO Strategy', note: 'Structure, roles, and capability' },
  { name: 'Leadership Advisory', category: 'CHRO Strategy', note: 'Promoter and CXO partnership' },
  { name: 'Performance Management', category: 'CHRO Strategy', note: 'KRA / KPI and accountability' },
  { name: 'Employee Relations', category: 'CHRO Strategy', note: 'IR, grievances, and engagement' },
  { name: 'Talent Acquisition', category: 'CHRO Strategy', note: 'Leadership and volume hiring' },
  { name: 'Change Management', category: 'CHRO Strategy', note: 'People transformation with operations' },
  { name: 'Manpower Budgeting', category: 'CHRO Strategy', note: 'Headcount and cost planning' },
  { name: 'Process Automation', category: 'AI & HR Automation', note: 'HR operating workflows' },
  { name: 'HRIS Digitisation', category: 'AI & HR Automation', note: 'Systems, MIS, and records' },
  { name: 'HR Analytics', category: 'AI & HR Automation', note: 'Management reporting' },
  { name: '5-Vertical Onboarding', category: 'AI & HR Automation', note: 'AtomSource Group intake to vault' },
  { name: 'Employee Code Generation', category: 'AI & HR Automation', note: 'Prefix / Initials / 0001' },
  { name: 'PDF Document Vault', category: 'AI & HR Automation', note: 'Auto-generated joining files' },
  { name: 'Workspace ↔ M365 Sync', category: 'AI & HR Automation', note: 'Master identity record' },
  { name: 'WhatsApp CV Screening', category: 'AI & HR Automation', note: 'AI-assisted first-pass hiring' },
  { name: 'Payroll Management', category: 'Payroll & ERP', note: 'Monthly salary register control' },
  { name: 'Attendance Reconciliation', category: 'Payroll & ERP', note: 'Muster against the master sheet' },
  { name: 'Odoo ERP Governance', category: 'Payroll & ERP', note: 'HGEL & Qbits Energy' },
  { name: 'Master Employee Sheet', category: 'Payroll & ERP', note: 'Single employee record' },
  { name: 'HR Portal Integration', category: 'Payroll & ERP', note: 'Operations access to HR master' },
  { name: 'Payroll Oversight', category: 'Payroll & ERP', note: 'Compliance monitoring' },
  { name: 'Labour Law Compliance', category: 'Compliance & Advisory', note: 'Factory and Labour Acts' },
  { name: 'PF & ESIC Governance', category: 'Compliance & Advisory', note: 'Zero audit misses on record' },
  { name: 'HR Policies & SOPs', category: 'Compliance & Advisory', note: 'Documented people systems' },
  { name: 'HR Audit Readiness', category: 'Compliance & Advisory', note: 'Inspection-ready files' },
  { name: 'Factory HR', category: 'Compliance & Advisory', note: 'Contract labour and plant HR' },
  { name: 'Multi-State Handbooks', category: 'Compliance & Advisory', note: 'Gujarat & Maharashtra' },
  { name: 'PeopleAxis SME Advisory', category: 'Compliance & Advisory', note: 'Manufacturing and MSME practice' },
  { name: 'HR Process Outsourcing', category: 'Compliance & Advisory', note: 'Selective engagements' },
]

export const capabilityTabs: Array<'All' | CapabilityCategory> = [
  'All',
  'CHRO Strategy',
  'AI & HR Automation',
  'Payroll & ERP',
  'Compliance & Advisory',
]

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
      'Leading group-wide HR strategy, workforce planning, and organisational design aligned with business expansion and multi-unit operations.',
      'Building scalable HR governance, structured policies, SOPs, and audit-ready statutory and labour law compliance frameworks (PF, ESIC, Factory & Labour Acts).',
      'Driving leadership hiring, talent acquisition systems, onboarding, and capability building across corporate and operational teams.',
      'Designing performance management frameworks (KRA/KPI), accountability structures, and retention initiatives.',
      'Overseeing HRIS digitisation, HR MIS reporting, and manpower budgeting.',
      'Partnering with promoters and senior leadership on industrial relations, grievance redressal, and long-term people transformation.',
    ],
  },
  {
    period: 'Aug 2019 – Present',
    role: 'Founder',
    org: 'PeopleAxis Advisory',
    location: 'Surat, Gujarat · Independent advisory practice',
    points: [
      'Strategic HR and workforce advisory for manufacturing units and growth-oriented organisations building structured, compliant, execution-ready people systems.',
      'Advisory across HR strategy, operations, talent acquisition, statutory compliance, employee relations, performance, policies, HR audit, HRIS, organisation structure, and HR MIS.',
      'Key clients: Heaven Green Energy Ltd.; Aerowalk International India Private Limited; Elysium.India; SARINE; Tech Mahindra.',
    ],
  },
  {
    period: 'Apr 2026 – Sep 2026',
    role: 'Head of Human Resources',
    org: 'Aerowalk International India Private Limited',
    location: 'Surat, Gujarat · On-site',
    points: [
      'Drove people strategy aligned with business goals, including workforce planning, talent acquisition, organisational design, performance, engagement, and HR operations.',
      'Led HR transformation work, HRIS implementation, and governance with a focus on compliance and efficiency.',
    ],
  },
  {
    period: 'Apr 2025 – Mar 2026',
    role: 'Human Resources Manager',
    org: 'Aerowalk International India Private Limited',
    location: 'Surat, Gujarat · On-site',
    points: [
      'HR leadership for a footwear manufacturing company (brands: Aeroblu, Puntoblu, Lilblu, Aeros), covering statutory practice and HR transformation.',
    ],
  },
  {
    period: 'Dec 2019 – Mar 2025',
    role: 'Head of Human Resources',
    org: 'Elysium.India',
    location: 'Surat, Gujarat · On-site',
    points: [
      'Established the end-to-end HR function for a digital printing and sublimation paper manufacturing company during market penetration.',
      'Designed and implemented HR policies, SOPs, and an HRIS platform to support growth and operational scalability.',
      'Reduced time-to-hire by 30% through recruitment process improvement, employer branding, and talent pipeline development.',
      'Led workforce planning, manpower budgeting, and organisation structure aligned with expansion.',
      'Managed factory HR operations, including contract labour, safety compliance, and employee relations.',
    ],
  },
  {
    period: 'Jan 2018 – Nov 2019',
    role: 'Assistant General Manager Human Resources',
    org: 'SARINE',
    location: 'Surat, Gujarat · On-site',
    points: [
      'Designed HR systems architecture, including job analysis frameworks, competency mapping, and organisational development initiatives.',
      'Conducted training needs analysis, facilitated learning programmes, and implemented performance monitoring and employee relations.',
      'Served as mediator between employees and management.',
    ],
  },
  {
    period: 'Nov 2013 – Dec 2017',
    role: 'Assistant Manager Human Resources',
    org: 'Tech Mahindra',
    location: 'India',
    points: [
      'Managed customer support, escalation handling, and service quality, including troubleshooting, reporting, and customer feedback.',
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
  {
    school: 'Indian Institute of Technology, Roorkee',
    credential: 'Master of Engineering, Computer and Information Systems Security / Information Assurance',
    period: 'Feb 2012 – May 2013',
  },
  {
    school: 'Rajasthan Technical University, Kota',
    credential: 'Bachelor of Technology, Computer Engineering',
    period: 'Aug 2011 – May 2014',
  },
  {
    school: 'Haryana',
    credential: 'Diploma of Education, Computer Engineering',
    period: 'Aug 2008 – Jun 2011',
  },
  {
    school: 'Gujarat State Board of Higher Secondary Education',
    credential: 'SSC (10th)',
    period: 'Jun 2007 – Jul 2008',
  },
]

export const advisory = {
  tagline: 'People | Talent | Process | Compliance | Performance.',
  overview:
    'PeopleAxis Advisory is a strategic HR and workforce advisory firm supporting manufacturing units, MSMEs, and growth-driven organisations in building strong people systems, compliant operations, and high-performing workforces.',
  approach:
    'The practice works with founders, CXOs, and plant leadership to align people strategy with business objectives. The work is hands-on and execution-driven: policies, SOPs, KRAs/KPIs, HR systems, and compliance frameworks that reduce risk and support scalable growth.',
  pillars: [
    { title: 'HR Strategy & Workforce Planning', text: 'People plans tied to plant capacity, growth, and leadership structure.' },
    { title: 'HR Operations & Process Structuring', text: 'Documented operating rhythms for joining, records, payroll inputs, and exits.' },
    { title: 'Talent Acquisition & Recruitment Systems', text: 'Role-fit hiring for manufacturing, operations, and leadership positions.' },
    { title: 'Statutory Compliance & HR Governance', text: 'PF, ESIC, labour law, audits, and inspection readiness.' },
    { title: 'Employee Relations & Workplace Practices', text: 'Factory HR, contract labour, grievances, and workplace conduct.' },
    { title: 'Performance Management Systems', text: 'KRAs, KPIs, and role clarity that managers can actually run.' },
    { title: 'HR Policies, SOPs & Documentation', text: 'Handbooks, joining files, retention rules, and SOP libraries.' },
    { title: 'HRIS & Process Digitisation', text: 'HR systems, MIS, and practical automation around the employee lifecycle.' },
  ],
  specialties: [
    'Recruitment, Hiring & Talent Acquisition',
    'Leadership & Critical Role Hiring',
    'HR Policies, SOPs & Governance Frameworks',
    'Strategic HR Consulting & HR Advisory',
    'HRBP Support for Manufacturing & Growing Organisations',
    'KRAs, KPIs & Performance Management Systems',
    'HR Process Outsourcing (Selective Engagements)',
    'Payroll Oversight & Compliance Monitoring',
    'Workforce Planning & Manpower Optimisation',
    'HR Audits, Inspections & Compliance Readiness',
    'People Analytics, HR MIS & Reporting',
    'Training & Leadership Development',
  ],
  flow: [
    { step: '01', title: 'Diagnose', text: 'Read the current HR foundation: records, payroll inputs, compliance, hiring, and role clarity.' },
    { step: '02', title: 'Design', text: 'Write the policies, SOPs, KRAs/KPIs, and statutory controls the organisation can operate.' },
    { step: '03', title: 'Implement', text: 'Put the systems in place with plant and leadership teams, including HRIS and documentation.' },
    { step: '04', title: 'Govern', text: 'Hold the rhythm with MIS, audit readiness, and accountable people practices.' },
  ],
  clients: [
    'Heaven Green Energy Ltd.',
    'Aerowalk International India Private Limited',
    'Elysium.India',
    'SARINE',
    'Tech Mahindra',
  ],
}

export const practiceNote = {
  title: 'Employee records are quiet insurance',
  body: 'A clear retention system protects both the organisation and the employee — years after someone joins or leaves. Joining and identity files, payroll and PF/ESIC records, performance notes, and full-and-final papers each have a different life. Good HR is being able to find the right record in five minutes.',
  source: 'From Yaxay Gajjar’s published HR practice note on employee documentation.',
}

export const teams = [
  'AtomSource Industries',
  'PeopleAxis Advisory',
  'Aerowalk International',
  'Heaven Green Energy',
  'Qbits Energy',
  'Elysium.India',
  'SARINE',
  'Tech Mahindra',
] as const

export const proofPoints = [
  { label: 'HR leadership', value: '14+ years', note: 'Manufacturing, retail, and technology' },
  { label: 'Time-to-hire', value: '−30%', note: 'Process improvement and technology integration' },
  { label: 'PF, ESIC, labour law', value: 'Zero misses', note: 'Audit record across the career' },
] as const

export const howIWork = [
  {
    title: 'Diagnose the operating gap',
    text: 'Read the current HR foundation: records, payroll inputs, compliance, hiring, and role clarity before any new system is drawn.',
    caseId: 'payroll',
  },
  {
    title: 'Design the joining standard',
    text: 'Write one intake, identity, and document standard that five AtomSource verticals can actually run.',
    caseId: 'onboarding',
  },
  {
    title: 'Put payroll on one record',
    text: 'Reconcile attendance against the Master Employee Sheet, then close the monthly salary register through Odoo ERP.',
    caseId: 'payroll',
  },
  {
    title: 'Screen every inbound CV the same way',
    text: 'WhatsApp applications enter structured criteria, routing, and a visible hiring pipeline instead of remaining in individual chats.',
    caseId: 'screening',
  },
  {
    title: 'Write rules a plant can follow',
    text: 'Gujarat and Maharashtra handbooks, PF/ESIC controls, and KRAs that make accountability explicit at inspection.',
    caseId: 'statutory',
  },
  {
    title: 'Govern after go-live',
    text: 'Hold the rhythm with MIS, audit-ready files, and PeopleAxis frameworks that manufacturing and MSME teams can operate.',
    caseId: 'statutory',
  },
] as const

export const routes = [
  '/',
  '/proof',
  '/proof/work',
  '/proof/about',
  '/proof/resume',
  '/proof/contact',
  '/studio',
] as const
export type AppRoute = (typeof routes)[number]

export const proofNav: { href: string; label: string }[] = [
  { href: '/proof/work', label: 'Work' },
  { href: '/proof/about', label: 'About' },
  { href: '/proof/resume', label: 'Resume' },
  { href: '/proof/contact', label: 'Contact' },
]

export const studioNav: { href: string; label: string; section?: string }[] = [
  { href: '/studio', label: 'Home', section: 'top' },
  { href: '/studio/work', label: 'Work', section: 'work' },
  { href: '/studio/about', label: 'About', section: 'about' },
  { href: '/studio/process', label: 'How I work', section: 'process' },
  { href: '/studio/contact', label: 'Contact', section: 'contact' },
]
