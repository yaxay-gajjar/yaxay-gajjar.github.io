export const resumeHref = '/Yaxay-Gajjar-CHRO-Resume.pdf'
export const resumeName = 'Yaxay-Gajjar-CHRO-Resume.pdf'

export const profile = {
  name: 'Yaxay Gajjar',
  legalName: 'Yaxay B. Gajjar',
  location: 'Surat, Gujarat, India',
  region: 'Gujarat & Maharashtra',
  role: 'Group CHRO · AtomSource Industries',
  eyebrow: 'GROUP CHRO · ATOMSOURCE INDUSTRIES',
  headline: ['Building HR', 'systems that scale', 'multi-company groups.'] as const,
  intro:
    '14+ years leading HR operations, statutory compliance, payroll control, and leadership hiring across manufacturing, energy, and multi-company groups in Gujarat and Maharashtra. Founder of PeopleAxis Advisory.',
}

export const overview = {
  eyebrow: 'EXECUTIVE OVERVIEW',
  heading: 'Group HR that can be run, audited, and handed over.',
  body: 'Yaxay Gajjar is Group CHRO at AtomSource Industries, covering five verticals: ASI, ASM, ASB, ASAM, and ASCE. The work is multi-entity HR governance, digital onboarding, Keka HRMS, executive hiring, and statutory audit control across Gujarat and Maharashtra. He also founded PeopleAxis Advisory in August 2019, an independent HR advisory for manufacturing plants and multi-entity SMEs.',
  facts: [
    { label: 'Current mandate', value: 'Group CHRO, AtomSource Industries' },
    { label: 'Group verticals', value: 'ASI · ASM · ASB · ASAM · ASCE' },
    { label: 'Base', value: 'Surat, Gujarat, India' },
    { label: 'Advisory', value: 'PeopleAxis Advisory, founded 2019' },
  ],
}

export const pillarFilters = [
  { id: 'all', label: 'All 16' },
  { id: 'governance', label: 'Governance & Compliance' },
  { id: 'systems', label: 'Systems & Payroll' },
  { id: 'hiring', label: 'Hiring & Org Growth' },
  { id: 'plant', label: 'Plant & People' },
] as const

export type PillarFilter = (typeof pillarFilters)[number]['id']

export const capabilities = [
  {
    number: '01',
    title: 'Multi-Entity HR Governance',
    category: 'governance',
    image: '/pillars/pillar-01-governance.jpg',
    imageAlt: 'Multi-tower corporate campus at dusk, representing group HR governance across legal entities',
    text: 'ASI, ASM, ASB, ASAM, and ASCE keep their own legal identity while HR runs one operating rhythm. Employee codes, joining files, and master records stay distinct by company, so a promoter can see the group without mixing the entities. The control has to hold when a new vertical is added.',
  },
  {
    number: '02',
    title: 'Digital Onboarding & Single Master Register',
    category: 'systems',
    image: '/pillars/pillar-02-onboarding.jpg',
    imageAlt: 'Empty office reception desk with joining files and a closed laptop',
    text: 'A joiner should enter once and appear correctly in the company that employs them. Digital onboarding ties the offer, documents, employee code, and master register together before the person is marked active. Payroll, attendance, and audit later depend on that single record.',
  },
  {
    number: '03',
    title: 'Statutory Compliance & Audit Readiness',
    category: 'governance',
    image: '/pillars/pillar-03-compliance.jpg',
    imageAlt: 'Leather-bound statutory registers and inspection files under an amber lamp',
    text: 'PF, ESIC, and labour-law files are closed every month, not rebuilt the week before an inspection. Registers, challans, and supporting papers stay ready because the monthly close is the control. Across the audits Yaxay has owned, the record is zero non-compliance findings.',
  },
  {
    number: '04',
    title: 'Attendance-to-Payroll Control & Reconciliation',
    category: 'systems',
    image: '/pillars/pillar-04-payroll.jpg',
    imageAlt: 'Factory corridor with an attendance terminal under amber industrial light',
    text: 'Salary is only as clean as the attendance that feeds it. Shift punches, leave, overtime, and the employee master are reconciled before payroll is released. No attendance exception should reach a salary register without an explanation.',
  },
  {
    number: '05',
    title: 'HRMS & Digital HR Portal Architecture',
    category: 'systems',
    image: '/pillars/pillar-05-hrms.jpg',
    imageAlt: 'Dark operations room with amber system monitors and network cabling',
    text: 'Keka, Odoo, and HR Portal setups are used where they keep identity, attendance, salary registers, and policy on one employee record. The system is configured for the entities it must serve, so HR, accounts, and plant managers read the same facts. A portal that cannot survive month-end payroll is not finished.',
  },
  {
    number: '06',
    title: 'Executive, CXO & Technical Leadership Hiring',
    category: 'hiring',
    image: '/pillars/pillar-06-hiring.jpg',
    imageAlt: 'Empty executive boardroom with a long table and leather chairs',
    text: 'Promoters and business heads need CTOs, functional leaders, and core R&D or engineering teams without slowing the work already underway. Role clarity, a short interview path, and a named decision owner keep senior hiring from drifting. At Elysium.India, structured hiring workflows cut time-to-hire by 30%.',
  },
  {
    number: '07',
    title: 'Greenfield 0-to-1 Plant & Entity HR Launch',
    category: 'plant',
    image: '/pillars/pillar-07-greenfield.jpg',
    imageAlt: 'Newly built manufacturing plant exterior at dusk with amber site lights',
    text: 'New group companies and locations across Gujarat and Maharashtra, including Surat and Pune, need HR standing up with the site. That means statutory registrations, hiring pipelines, attendance, and the first policies before the headcount arrives. A plant that opens without those pieces spends its first year catching up.',
  },
  {
    number: '08',
    title: 'Manpower Budgeting & Headcount Cost Governance',
    category: 'governance',
    image: '/pillars/pillar-08-budget.jpg',
    imageAlt: 'Dark desk with ledgers, a calculator, and a headcount planning sheet',
    text: 'Headcount is a cost decision before it is a hiring decision. Sanctioned strength, compensation bands, and payroll cost are reviewed across the five AtomSource verticals so a new role has a budget and a reporting line. That governance is what stops informal hiring from breaking the monthly wage bill.',
  },
  {
    number: '09',
    title: 'Employee Handbooks, HR Policies & SOP Frameworks',
    category: 'governance',
    image: '/pillars/pillar-09-policy.jpg',
    imageAlt: 'Stack of dark policy binders and SOP folders on a wooden desk',
    text: 'People follow what is written down and actually used. Handbooks, HR policies, and SOP frames cover joining, attendance, leave, conduct, and exit in language a plant supervisor and an office manager can both apply. PeopleAxis Advisory writes these so the unit can keep running them after the engagement.',
  },
  {
    number: '10',
    title: 'KRA / KPI Performance & Appraisal Systems',
    category: 'hiring',
    image: '/pillars/pillar-10-appraisal.jpg',
    imageAlt: 'Empty meeting room with abstract amber performance charts on glass walls',
    text: 'Appraisal only works when the role, the measure, and the manager are clear before the cycle starts. KRA and KPI frames are built around the work the person actually owns, then reviewed on a calendar the business can keep. A score without a conversation does not change performance.',
  },
  {
    number: '11',
    title: 'Industrial & Employee Relations',
    category: 'plant',
    image: '/pillars/pillar-11-relations.jpg',
    imageAlt: 'Empty manufacturing plant floor with machinery under amber industrial lighting',
    text: 'Plant and corporate teams do not run on the same daily rhythm, but both need a fair, documented way to raise and close issues. Employee relations covers attendance discipline, grievances, shift realities, and the manager’s duty to act. The aim is a workplace that can be explained, not managed by exception.',
  },
  {
    number: '12',
    title: 'Contract Labour & Vendor Compliance Governance',
    category: 'plant',
    image: '/pillars/pillar-12-contract.jpg',
    imageAlt: 'Industrial plant gate at dusk with safety helmets resting on a bench',
    text: 'Contract and vendor labour still sit inside the plant’s statutory risk. Registers, licences, attendance, and wage records for contractor manpower have to stand beside the company’s own files. The principal employer must be able to show who is on site and on what terms.',
  },
  {
    number: '13',
    title: 'Compensation Banding, CTC & Offer Architecture',
    category: 'systems',
    image: '/pillars/pillar-13-compensation.jpg',
    imageAlt: 'Sealed offer folders and a CTC architecture booklet on a dark desk',
    text: 'CTC and offer letters should follow a band, not a negotiation that changes every week. Grade, components of pay, and the approved range are set so two similar roles do not leave with unrelated packages. The offer is the first payroll record, so it has to match what the company can actually pay.',
  },
  {
    number: '14',
    title: 'Full & Final Settlement & Exit Controls',
    category: 'governance',
    image: '/pillars/pillar-14-fnf.jpg',
    imageAlt: 'Exit clearance desk with a closed file, office keys, and a blank ID card',
    text: 'An exit is not closed when the person leaves the gate. Full and final settlement needs attendance closure, recoveries, statutory updates, and a documented handover. Clean F&F files belong to the same monthly discipline as PF and ESIC.',
  },
  {
    number: '15',
    title: 'Workforce Analytics, HR MIS & Promoter Reporting',
    category: 'systems',
    image: '/pillars/pillar-15-analytics.jpg',
    imageAlt: 'Dark analytics room with amber dashboard screens showing abstract charts',
    text: 'Promoters need a short, reliable view: headcount by entity, joiners and exits, attendance exceptions, payroll cost, and open statutory items. HR MIS is useful when the numbers come from the master register, not from a side sheet prepared the night before a review. The report should match the books.',
  },
  {
    number: '16',
    title: 'Managerial Coaching & Capability Building',
    category: 'plant',
    image: '/pillars/pillar-16-coaching.jpg',
    imageAlt: 'Empty training room with chairs arranged in a circle under amber window light',
    text: 'Managers make most people decisions. Coaching here is practical: how to run attendance, how to document a performance conversation, and how to raise a hiring need with a clear role. Capability building is about accountable managers, not a training calendar for its own sake.',
  },
] as const

export const contacts = {
  advisoryEmail: 'peopleaxisadvisory@gmail.com',
  advisoryPhone: '+91 97141 71713',
  advisoryPhoneHref: 'tel:+919714171713',
  whatsapp: 'https://wa.me/919714171713',
  linkedin: 'https://www.linkedin.com/in/yaxay-b-gajjar-7442921a6/',
  peopleAxisLinkedin: 'https://www.linkedin.com/company/peopleaxis-advisory/',
  linkedinCommunity: '2,179+',
}

export function whatsappHref(text: string) {
  return `${contacts.whatsapp}?text=${encodeURIComponent(text)}`
}

export function mailtoHref(subject: string, body: string) {
  return `mailto:${contacts.advisoryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export const mandateFilters = [
  { id: 'all', label: 'All 16' },
  { id: 'growth', label: 'Growth & Expansion' },
  { id: 'governance', label: 'Governance & Risk' },
  { id: 'cost', label: 'Cost & Org Design' },
  { id: 'leadership', label: 'Leadership & Continuity' },
] as const

export type MandateFilter = (typeof mandateFilters)[number]['id']

export const boardroomMandates = [
  {
    number: '01',
    title: '0-to-1 Entity & Plant HR Launch',
    category: 'growth',
    image: '/mandates/mandate-01-launch.jpg',
    imageAlt: 'Empty new manufacturing hall at dusk with amber site lights, representing a greenfield plant launch',
    text: 'New group companies and locations in Surat, Pune, and other sites need HR standing up with the plant. That means statutory registrations, hiring pipelines, attendance, and the first written policies before the headcount arrives. A site that opens without those pieces spends its first year catching up.',
  },
  {
    number: '02',
    title: 'CXO & Technical Leadership Hiring',
    category: 'growth',
    image: '/mandates/mandate-02-cxo.jpg',
    imageAlt: 'Empty executive interview room with two leather chairs and amber window light',
    text: 'Promoters and business heads need CTOs, plant heads, R&D leads, and functional leaders without slowing the work already underway. Role clarity, a short interview path, and a named decision owner keep senior hiring from drifting. At Elysium.India, structured hiring workflows cut time-to-hire by 30%.',
  },
  {
    number: '03',
    title: 'Manpower Budgeting & Cost-to-Revenue Control',
    category: 'cost',
    image: '/mandates/mandate-03-budget.jpg',
    imageAlt: 'Dark planning table with closed ledgers under a brass lamp',
    text: 'Headcount is a cost decision before it is a hiring decision. Annual plans, sanctioned strength, and payroll cost are reviewed across the five AtomSource verticals so a new role has a budget and a reporting line. That control is what keeps informal hiring from breaking the monthly wage bill.',
  },
  {
    number: '04',
    title: 'Statutory Risk Shield & Zero-Miss Audit Readiness',
    category: 'governance',
    image: '/mandates/mandate-04-risk.jpg',
    imageAlt: 'Dark archive vault with steel cabinets and sealed boxes under an amber lamp',
    text: 'PF, ESIC, and labour-law files protect directors and promoters only when they are closed every month. Registers, challans, and supporting papers stay inspection-ready because the monthly close is the control. Across the audits Yaxay has owned, the record is zero non-compliance findings.',
  },
  {
    number: '05',
    title: 'Multi-Entity Org Design & Reporting Architecture',
    category: 'cost',
    image: '/mandates/mandate-05-org.jpg',
    imageAlt: 'Scale model of connected industrial buildings on a dark studio table',
    text: 'ASI, ASM, ASB, ASAM, and ASCE need clear spans of control without mixing the legal entities. Reporting lines, employee codes, and manager accountability stay distinct by company, so a promoter can see the group without splitting the record. The design has to hold when a sixth vertical is added.',
  },
  {
    number: '06',
    title: 'Group Compensation & Incentive Philosophy',
    category: 'cost',
    image: '/mandates/mandate-06-comp.jpg',
    imageAlt: 'Closed cream folders, a fountain pen, and a brass paperweight on a dark table',
    text: 'CTC and offer letters should follow a band, not a negotiation that changes every week. Grade, components of pay, and the approved range are set so two similar roles do not leave with unrelated packages. Retention holds when the offer matches what the company can actually pay.',
  },
  {
    number: '07',
    title: 'HRMS & Digital Transformation Roadmap',
    category: 'growth',
    image: '/mandates/mandate-07-hrms.jpg',
    imageAlt: 'Dark server room with amber rack lights and a closed laptop on a desk',
    text: 'Growing groups break when each company runs its own spreadsheet. Keka, Odoo, and HR Portal setups are used where they keep identity, attendance, salary registers, and policy on one employee record. A portal that cannot survive month-end payroll is not finished.',
  },
  {
    number: '08',
    title: 'Promoter-to-Professional Management Transition',
    category: 'leadership',
    image: '/mandates/mandate-08-transition.jpg',
    imageAlt: 'Founder desk with closed policy binders, an empty leather chair, and an amber lamp',
    text: 'Founder-led groups often run on memory, informal approvals, and a few trusted people. The transition is to written policy, named owners, and records a professional manager can pick up. The aim is a company that still runs when the promoter is not in the room.',
  },
  {
    number: '09',
    title: 'Succession Planning & Critical Role Continuity',
    category: 'leadership',
    image: '/mandates/mandate-09-succession.jpg',
    imageAlt: 'Empty succession room with three chairs of different heights under amber window light',
    text: 'Plant, R&D, and commercial work should not stop because one person is away. Critical roles need a named deputy, a documented handover, and a hiring path that can start before the seat is empty. Continuity is an operating control, not a slide prepared after a resignation.',
  },
  {
    number: '10',
    title: 'Board & Executive HR MIS Reporting',
    category: 'leadership',
    image: '/mandates/mandate-10-mis.jpg',
    imageAlt: 'Dark boardroom with abstract amber dashboard screens and empty chairs',
    text: 'Promoters need a short monthly view: headcount, attrition, hiring movement, payroll cost, and open statutory items. The numbers have to come from the master register, not from a side sheet prepared the night before a review. A board pack is useful only when it matches the books.',
  },
  {
    number: '11',
    title: 'Industrial Relations & Plant Continuity Governance',
    category: 'governance',
    image: '/mandates/mandate-11-ir.jpg',
    imageAlt: 'Night-shift plant control room overlooking a quiet manufacturing floor',
    text: 'Shop-floor discipline, shift compliance, and contractor oversight keep a plant running without daily firefighting. Issues need a documented path from the floor to the manager who can close them. The aim is uninterrupted operations that can be explained, not managed by exception.',
  },
  {
    number: '12',
    title: 'Policy, Ethics & POSH Governance',
    category: 'governance',
    image: '/mandates/mandate-12-posh.jpg',
    imageAlt: 'Closed ethics committee room with a round table, sealed handbook, and amber pendant light',
    text: 'Handbooks, internal committees, and a fair disciplinary process have to be written down and actually used. POSH and conduct files need named owners and records that stand up if they are asked for later. People follow what is documented, not what was said once in a meeting.',
  },
  {
    number: '13',
    title: 'New-Vertical Workforce Integration',
    category: 'growth',
    image: '/mandates/mandate-13-integrate.jpg',
    imageAlt: 'Two adjoining office wings connected by a glass corridor at dusk',
    text: 'When a new group entity launches, employee codes, grades, leave, and payroll cannot stay on the old informal list. Each company keeps its legal identity while HR brings the new workforce onto the same operating rhythm. Integration is finished when attendance and salary close cleanly in the first month.',
  },
  {
    number: '14',
    title: 'Performance Accountability & KRA/KPI Alignment',
    category: 'cost',
    image: '/mandates/mandate-14-kra.jpg',
    imageAlt: 'Dark performance room with abstract amber scorecard lines on glass and an empty desk',
    text: 'Annual business targets have to land on department and manager scorecards before the cycle starts. KRA and KPI frames are built around the work the person actually owns, then reviewed on a calendar the business can keep. A score without a conversation does not change performance.',
  },
  {
    number: '15',
    title: 'Contractor & Principal-Employer Governance',
    category: 'governance',
    image: '/mandates/mandate-15-contractor.jpg',
    imageAlt: 'Industrial contractor yard at dusk with stacked materials, a gatehouse, and amber floodlights',
    text: 'Third-party workforce still sits inside the plant’s statutory risk. Registers, licences, attendance, and wage records for contractor manpower have to stand beside the company’s own files. The principal employer must be able to show who is on site and on what terms.',
  },
  {
    number: '16',
    title: 'Retention, Exit Controls & Knowledge Protection',
    category: 'leadership',
    image: '/mandates/mandate-16-retention.jpg',
    imageAlt: 'Dark handover archive with closed boxes, a returned access-card tray, and an amber lamp',
    text: 'An exit is not closed when the person leaves the gate. Full and final settlement, notice discipline, and a documented handover keep knowledge and access from walking out with the employee. Clean F&F files belong to the same monthly discipline as PF and ESIC.',
  },
] as const

export const perspectives = [
  {
    title: 'Multi-Entity HR Architecture',
    text: 'Growing groups break when each company runs its own spreadsheet. One employee-coding system and one master register keep ASI, ASM, ASB, ASAM, and ASCE distinct without splitting the record.',
  },
  {
    title: 'Inspection-Ready Statutory Compliance',
    text: 'PF, ESIC, full-and-final documentation, and labour registers should not wait for a year-end scramble. The files hold up when they are closed every month.',
  },
  {
    title: 'Scaling Hiring Without Losing Control',
    text: 'Hiring can move faster without losing role clarity. At Elysium.India, structured workflows, role benchmarks, and talent pipelines cut time-to-hire by 30%.',
  },
  {
    title: 'HR as Business Infrastructure',
    text: 'Founders do not need a generic HR deck. They need clear policies, clean payroll, and managers who are accountable for the people decisions in front of them.',
  },
]

export const inquiryTopics = [
  {
    id: 'compliance',
    label: 'Compliance Audit',
    subject: 'Compliance audit enquiry',
    message:
      'Hello Yaxay, I would like to discuss a PF, ESIC, and labour-law compliance audit for our organisation.',
  },
  {
    id: 'setup',
    label: '0-to-1 HR Setup',
    subject: '0-to-1 HR setup enquiry',
    message:
      'Hello Yaxay, I would like to discuss setting up HR operations, statutory registrations, hiring, and policies for a new entity or plant.',
  },
  {
    id: 'hrms',
    label: 'Multi-Entity HRMS',
    subject: 'Multi-entity HRMS enquiry',
    message:
      'Hello Yaxay, I would like to discuss a multi-entity HRMS setup covering legal entities, employee master data, and payroll governance.',
  },
  {
    id: 'advisory',
    label: 'Executive Advisory',
    subject: 'Executive advisory enquiry',
    message:
      'Hello Yaxay, I would like to discuss executive HR advisory for our leadership team.',
  },
] as const

export const heroStats = [
  { value: '14+', label: 'Years' },
  { value: '5', label: 'Verticals' },
  { value: 'Zero', label: 'Audit Misses' },
]

export const metrics = [
  { target: 14, suffix: '+', label: 'Years in HR Leadership' },
  { target: 5, suffix: '', label: 'AtomSource Group Verticals', note: 'ASI · ASM · ASB · ASAM · ASCE' },
  { target: 30, suffix: '%', label: 'Faster Hiring at Elysium.India', note: 'Dec 2019 – Mar 2025' },
  { target: 0, suffix: '', label: 'Non-Compliance Findings', note: 'PF, ESIC & Labour Law Audits' },
  { target: 2019, suffix: '', label: 'PeopleAxis Advisory Founded' },
]

export const organisations = [
  'AtomSource Industries (ASI)',
  'AtomSource Motion (ASM)',
  'AtomSource Biotech (ASB)',
  'AtomSource Advanced Materials (ASAM)',
  'AtomSource Cell Energy (ASCE)',
  'PeopleAxis Advisory',
  'Heaven Green Energy Ltd.',
  'Qbits Energy',
  'Aerowalk International',
  'Elysium.India',
  'SARINE',
  'Tech Mahindra',
]

export type CaseStudy = {
  id: string
  index: string
  tab: string
  category: string
  title: string
  summary: string
  role: string
  year: string
  tone: 'warm' | 'deep' | 'olive'
  visual: string
  pills: string[]
  scope: string
  built: string[]
  outcome: string
}

export const cases: CaseStudy[] = [
  {
    id: 'onboarding',
    index: '01',
    tab: 'Project 01',
    category: 'AtomSource Industries · 2026',
    title: 'Multi-Vertical Digital Onboarding Architecture',
    summary:
      'Unified onboarding, entity-wise employee coding for ASI, ASM, ASB, ASAM and ASCE, PDF archival, and a single-source master register across five verticals.',
    role: 'Group CHRO',
    year: '2026',
    tone: 'warm',
    visual: '/work/onboarding.png',
    pills: ['ASI', 'ASM', 'ASB', 'ASAM', 'ASCE', 'PDF archive', 'Master register'],
    scope:
      'Joining across AtomSource Industries, Motion, Biotech, Advanced Materials, and Cell Energy. Each vertical needed the same identity, document, and record standard from the first intake.',
    built: [
      'A shared digital onboarding path for all five group companies.',
      'Employee codes generated by vertical prefix, so ASI, ASM, ASB, ASAM, and ASCE records stay distinct and unique.',
      'Joining documents written to a PDF archive before a person is marked active.',
      'One master employee register as the source for identity, mail, and HR records.',
    ],
    outcome:
      'Joiners across the five verticals enter one intake, receive a unique employee code, and land in a complete joining file on a single master register.',
  },
  {
    id: 'keka',
    index: '02',
    tab: 'Project 02',
    category: 'AtomSource Group · 2026',
    title: 'Group HRMS & Multi-Entity Keka Rollout',
    summary:
      'Legal-entity hierarchy, compensation structure, work locations, and master employee data governance across the five AtomSource group companies.',
    role: 'Group CHRO',
    year: '2026',
    tone: 'deep',
    visual: '/work/keka.png',
    pills: ['Legal entities', 'Compensation', 'Work locations', 'Master data', 'Keka HRMS'],
    scope:
      'Group HRIS for AtomSource Industries, Motion, Biotech, Advanced Materials, and Cell Energy. Each company needed its own legal identity, pay structure, and work location, held on one employee master.',
    built: [
      'A legal-entity hierarchy covering the five AtomSource group companies.',
      'Compensation structure mapped to the employing entity.',
      'Work locations recorded for Gujarat and Maharashtra operations.',
      'Master employee data governed in Keka so identity, pay, and location stay on one record.',
    ],
    outcome:
      'The five group companies now sit on one HRMS, with legal entity, compensation, work location, and master employee data held together.',
  },
  {
    id: 'compliance',
    index: '03',
    tab: 'Project 03',
    category: 'Manufacturing & Energy Groups · 2018–Present',
    title: 'Zero-Gap Statutory Compliance & Audit System',
    summary:
      'PF, ESIC, and labour-law audit readiness, statutory registers, and payroll controls, with audits closed with zero non-compliance findings.',
    role: 'HR leadership',
    year: '2018–Present',
    tone: 'olive',
    visual: '/work/compliance.png',
    pills: ['PF', 'ESIC', 'Labour law', 'Registers', 'Payroll controls'],
    scope:
      'Statutory control for manufacturing and energy operations: PF, ESIC, labour-law files, payroll inputs, and the registers an inspector asks to see.',
    built: [
      'PF, ESIC, and labour-law control points mapped into day-to-day HR work.',
      'Payroll aligned to attendance and the employee master, so month-end is a close rather than a reconstruction.',
      'Documentation kept in a form that can be produced at audit, including state handbooks for Gujarat and Maharashtra where operations require them.',
    ],
    outcome: 'PF, ESIC, and labour-law audits have been closed with zero non-compliance findings.',
  },
  {
    id: 'hiring',
    index: '04',
    tab: 'Project 04',
    category: 'Elysium.India · 2019–2025',
    title: 'Building HR from Scratch & 30% Faster Hiring',
    summary:
      'The HR function was built from zero: role benchmarks, structured hiring workflows, and talent pipelines that cut time-to-hire by 30%.',
    role: 'Head of HR',
    year: '2019–2025',
    tone: 'warm',
    visual: '/work/hiring.png',
    pills: ['Role benchmarks', 'Hiring workflows', 'Talent pipelines', '30% faster'],
    scope:
      'Elysium.India, a digital printing and sublimation paper manufacturer in Surat. From December 2019 to March 2025 the HR function had to be set up and then run as the company expanded.',
    built: [
      'HR policies, SOPs, and an HRIS platform for a function that did not previously exist.',
      'Structured hiring workflows, clear role benchmarks, and steady talent pipelines.',
      'Workforce planning, manpower budgeting, and organisation structure as the company grew.',
      'Factory HR operations covering contract labour, safety compliance, and employee relations.',
    ],
    outcome:
      'Time-to-hire was cut by 30% through structured hiring workflows, role benchmarks, and talent pipelines.',
  },
  {
    id: 'advisory',
    index: '05',
    tab: 'Project 05',
    category: 'PeopleAxis Advisory · 2019–Present',
    title: 'PeopleAxis Advisory — HR Systems for SMEs',
    summary:
      'Independent HR advisory helping manufacturing units and multi-entity SMEs in Gujarat and Maharashtra build policies, appraisals, and compliance systems.',
    role: 'Founder',
    year: '2019–Present',
    tone: 'deep',
    visual: '/work/advisory.png',
    pills: ['Policies', 'Appraisals', 'Compliance', 'Gujarat', 'Maharashtra'],
    scope:
      'PeopleAxis Advisory, founded in August 2019, works with manufacturing units, multi-entity groups, and growing SMEs that need written people systems they can keep running.',
    built: [
      'Employee handbooks and policies written for plant and office teams.',
      'Appraisal frameworks with KRAs and KPIs a manager can actually use.',
      'PF, ESIC, and labour-law files prepared so a unit can produce them at inspection.',
      'HRIS and master-data setups that keep employee records in one place.',
    ],
    outcome:
      'Manufacturing units and SMEs leave with written policies, appraisal frames, and statutory files they can run after the engagement.',
  },
  {
    id: 'aerowalk',
    index: '06',
    tab: 'Project 06',
    category: 'Aerowalk International · 2025–2026',
    title: 'Plant & Corporate HR Operations Scale-Up',
    summary:
      'Workforce planning, plant-and-office HR operations, attendance discipline, and leadership alignment while Aerowalk International scaled in Surat.',
    role: 'Head of HR / HR Manager',
    year: '2025–2026',
    tone: 'olive',
    visual: '/work/aerowalk.png',
    pills: ['Workforce planning', 'Plant HR', 'Attendance', 'Leadership'],
    scope:
      'Aerowalk International India, a footwear manufacturer in Surat. HR leadership covered statutory practice, HRIS, workforce planning, and day-to-day operations across plant and office teams.',
    built: [
      'Workforce planning aligned to plant and office needs as the company grew.',
      'Attendance discipline tied to the employee record.',
      'HR operations covering hiring, statutory practice, and employee queries.',
      'Leadership alignment on people decisions across factory and corporate teams.',
    ],
    outcome:
      'Plant and office HR ran on one operating rhythm: planned headcount, recorded attendance, and managers working from the same people decisions.',
  },
  {
    id: 'payroll',
    index: '07',
    tab: 'Project 07',
    category: 'Heaven Green Energy & Qbits Energy · Surat',
    title: 'Employee Master Data & Payroll Portal Governance',
    summary:
      'Centralised employee master data, payroll reconciliation controls, and HR policy governance across HGEL and Qbits Energy.',
    role: 'HR Manager',
    year: 'Surat',
    tone: 'warm',
    visual: '/work/payroll.png',
    pills: ['Master sheet', 'Attendance', 'Salary register', 'HR Portal', 'Odoo ERP'],
    scope:
      'Monthly payroll for Heaven Green Energy Ltd and Qbits Energy in Surat, run through Odoo ERP and the HR Portal.',
    built: [
      'Attendance reconciled against the Master Employee Sheet before the salary register is closed.',
      'The monthly salary register closed on one employee master.',
      'Odoo ERP holding the payroll close.',
      'The HR Portal carrying the same employee record used for policy and operations.',
    ],
    outcome:
      'Attendance, the salary register, the master sheet, and the HR Portal sit on one employee record for the monthly close.',
  },
  {
    id: 'enterprise',
    index: '08',
    tab: 'Project 08',
    category: 'SARINE & Tech Mahindra · 2013–2019',
    title: 'Enterprise & Precision-Tech HR Operations',
    summary:
      'Assistant Manager HR at Tech Mahindra, then AGM HR at SARINE: onboarding, employee relations, attendance and payroll coordination, and statutory compliance.',
    role: 'Assistant Manager HR / AGM HR',
    year: '2013–2019',
    tone: 'deep',
    visual: '/work/enterprise.png',
    pills: ['Onboarding', 'Employee relations', 'Attendance', 'Payroll', 'PF / ESIC'],
    scope:
      'Tech Mahindra from November 2013 to December 2017, then SARINE from January 2018 to November 2019. The work covered HR operations for technology and precision-engineering teams.',
    built: [
      'Onboarding and employee records kept in order for new joiners.',
      'Day-to-day employee relations and first-line queries from staff and managers.',
      'Attendance and payroll inputs coordinated with operations.',
      'Statutory compliance support, including PF and ESIC records. At SARINE this also covered job analysis, competency mapping, training needs, and performance monitoring.',
    ],
    outcome:
      'Joiners, attendance, payroll inputs, employee relations, and statutory records were handled as regular HR operations rather than ad-hoc follow-up.',
  },
]

export const advisory = {
  eyebrow: 'PEOPLEAXIS ADVISORY & LEADERSHIP',
  heading: 'Practical HR structure for growing organisations.',
  intro:
    'PeopleAxis Advisory is an independent HR advisory founded in August 2019. The practice works with manufacturing units, multi-entity groups, and growing SMEs across Gujarat and Maharashtra that need written people systems, clean statutory files, and hiring that can be run without informal shortcuts.',
  services: [
    {
      number: '01 / HR AUDITS & COMPLIANCE',
      title: 'Statutory files that stand up to inspection.',
      text: 'PF, ESIC, and labour-law gap reviews, audit preparation, and register systems a manufacturing unit can keep current after the engagement.',
      href: 'mailto:peopleaxisadvisory@gmail.com',
      label: 'Discuss a compliance review',
    },
    {
      number: '02 / POLICY & ORG DESIGN',
      title: 'Handbooks and roles written for real teams.',
      text: 'Employee handbooks, role clarity, appraisal frameworks, and hiring workflows written for plant and office teams that have to use them.',
      href: 'mailto:peopleaxisadvisory@gmail.com',
      label: 'Discuss policy and structure',
    },
    {
      number: '03 / HRIS & AUTOMATION',
      title: 'Employee data that stays in one place.',
      text: 'Digitised onboarding, attendance and payroll alignment, and master employee data systems that keep one record for HR, payroll, and audit.',
      href: 'mailto:peopleaxisadvisory@gmail.com',
      label: 'Discuss HR systems',
    },
  ],
}

export type CareerFilter = 'all' | 'current' | 'corporate' | 'advisory'

export type CareerRole = {
  id: string
  period: string
  role: string
  org: string
  location: string
  summary: string
  points: string[]
  tags: string[]
  entities: string[]
  filters: Exclude<CareerFilter, 'all'>[]
  current: boolean
}

export const careerFilters: { id: CareerFilter; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'current', label: 'Current Roles' },
  { id: 'corporate', label: 'Corporate Leadership' },
  { id: 'advisory', label: 'Advisory' },
]

export const careerRoles: CareerRole[] = [
  {
    id: 'atomsource',
    period: 'Oct 2026 – Present',
    role: 'Group CHRO',
    org: 'AtomSource Industries',
    location: 'Gujarat & Maharashtra · 5 verticals: ASI, ASM, ASB, ASAM, ASCE',
    summary:
      'Leads group HR across five AtomSource companies, with one operating system for joining, employee records, HRMS, executive hiring, and statutory control.',
    points: [
      'Multi-entity HR governance across ASI, ASM, ASB, ASAM, and ASCE.',
      'Unified digital onboarding, entity-wise employee coding, and a single master register.',
      'Keka HRMS rollout covering legal entities, compensation, work locations, and master data.',
      'Executive hiring and statutory audit controls for PF, ESIC, and labour law.',
    ],
    tags: ['Group HR Architecture', 'Statutory Compliance', 'Hiring Systems', 'HRIS'],
    entities: ['ASI', 'ASM', 'ASB', 'ASAM', 'ASCE'],
    filters: ['current', 'corporate'],
    current: true,
  },
  {
    id: 'peopleaxis',
    period: 'Aug 2019 – Present',
    role: 'Founder',
    org: 'PeopleAxis Advisory',
    location: 'Independent HR Advisory · Gujarat & Maharashtra',
    summary:
      'Independent HR consulting for manufacturing plants and multi-entity SMEs, covering statutory files, written policy, appraisals, and HRIS workflows.',
    points: [
      'Statutory compliance audits for PF, ESIC, and labour-law records.',
      'HR policy handbooks written for plant and office teams.',
      'Appraisal frameworks with KRAs and KPIs a manager can use.',
      'HRIS workflows that keep employee records in one place.',
    ],
    tags: ['Advisory', 'Statutory Compliance', 'Policy Design', 'HRIS'],
    entities: ['Manufacturing plants', 'Multi-entity SMEs'],
    filters: ['current', 'advisory'],
    current: true,
  },
  {
    id: 'aerowalk-head',
    period: 'Apr 2026 – Sep 2026',
    role: 'Head of Human Resources',
    org: 'Aerowalk International India Pvt Ltd',
    location: 'Surat, Gujarat',
    summary:
      'Led plant and corporate HR through a growth period, covering workforce planning, attendance discipline, compliance, and leadership alignment.',
    points: [
      'Workforce planning for plant and office teams.',
      'Shift and attendance discipline tied to the employee record.',
      'Statutory compliance and day-to-day HR operations.',
      'Leadership alignment on people decisions across factory and corporate teams.',
    ],
    tags: ['Plant HR', 'Workforce Planning', 'Attendance', 'Statutory Compliance'],
    entities: ['Plant', 'Corporate'],
    filters: ['corporate'],
    current: false,
  },
  {
    id: 'aerowalk-manager',
    period: 'Apr 2025 – Mar 2026',
    role: 'HR Manager',
    org: 'Aerowalk International India Pvt Ltd',
    location: 'Surat, Gujarat',
    summary:
      'Ran HR operations for Aerowalk International, including statutory practice, hiring support, and plant-and-office employee administration.',
    points: [
      'Plant and corporate HR operations across Aeroblu, Puntoblu, Lilblu, and Aeros.',
      'Attendance, employee records, and statutory files kept in working order.',
      'Hiring and joining support for factory and office roles.',
      'Day-to-day employee queries handled with managers on the floor and in the office.',
    ],
    tags: ['HR Operations', 'Statutory Compliance', 'Plant HR', 'Hiring Systems'],
    entities: ['Aeroblu', 'Puntoblu', 'Lilblu', 'Aeros'],
    filters: ['corporate'],
    current: false,
  },
  {
    id: 'hgel',
    period: 'Surat operations',
    role: 'HR Manager',
    org: 'Heaven Green Energy Ltd (HGEL) & Qbits Energy',
    location: 'Surat, Gujarat',
    summary:
      'Ran end-to-end HR operations for HGEL and Qbits Energy, with one employee master, payroll reconciliation, and shared policy control.',
    points: [
      'End-to-end HR operations across both energy entities.',
      'Centralised employee master data governance.',
      'Payroll reconciliation controls against attendance and the salary register.',
      'HR policy management for HGEL and Qbits Energy.',
    ],
    tags: ['Master Data', 'Payroll Controls', 'HR Policy', 'HR Operations'],
    entities: ['HGEL', 'Qbits Energy'],
    filters: ['corporate'],
    current: false,
  },
  {
    id: 'elysium',
    period: 'Dec 2019 – Mar 2025',
    role: 'Head of HR',
    org: 'Elysium.India',
    location: 'Surat, Gujarat',
    summary:
      'Built the HR function from scratch, then ran hiring, policy, and statutory compliance as the manufacturing business expanded.',
    points: [
      'Set up HR policies, SOPs, and the operating rhythm for a function that did not previously exist.',
      'Role benchmarks, structured hiring workflows, and talent pipelines.',
      'Time-to-hire cut by 30% through those hiring systems.',
      'Statutory compliance kept clean across PF, ESIC, and labour-law files.',
    ],
    tags: ['HR from Scratch', 'Hiring Systems', 'Statutory Compliance', 'HRIS'],
    entities: ['Elysium.India'],
    filters: ['corporate'],
    current: false,
  },
  {
    id: 'sarine',
    period: 'Jan 2018 – Nov 2019',
    role: 'AGM HR',
    org: 'SARINE',
    location: 'Precision technology',
    summary:
      'Led HR for SARINE precision-technology teams: recruitment, employee relations, performance coordination, job analysis, and statutory compliance.',
    points: [
      'HR operations and recruitment for precision-technology teams.',
      'Employee relations and first-line people issues.',
      'Performance coordination, including job analysis, competency mapping, and training needs.',
      'Statutory compliance support for the HR function.',
    ],
    tags: ['HR Operations', 'Recruitment', 'Employee Relations', 'Performance'],
    entities: ['SARINE'],
    filters: ['corporate'],
    current: false,
  },
  {
    id: 'techmahindra-hr',
    period: 'Nov 2013 – Dec 2017',
    role: 'Assistant Manager HR',
    org: 'Tech Mahindra',
    location: 'Technology operations',
    summary:
      'Assistant Manager HR at Tech Mahindra, running onboarding, employee relations, attendance and payroll coordination, and statutory compliance support.',
    points: [
      'Onboarding and employee records for new joiners.',
      'Employee relations and day-to-day people queries.',
      'Attendance and payroll coordination with operations.',
      'Statutory compliance support, including PF and ESIC records.',
    ],
    tags: ['Onboarding', 'Employee Relations', 'Payroll Coordination', 'Statutory Compliance'],
    entities: ['Tech Mahindra'],
    filters: ['corporate'],
    current: false,
  },
]

export const education = [
  { credential: 'M.E. in Information Security', school: 'IIT Roorkee' },
  { credential: 'B.Tech in Computer Engineering', school: 'Rajasthan Technical University' },
  { credential: 'Diploma in Computer Engineering', school: 'Haryana' },
]

export const navLinks = [
  { id: 'home', number: '01', label: 'Home', href: '#home' },
  { id: 'overview', number: '02', label: 'Overview', href: '#overview' },
  { id: 'impact', number: '03', label: 'Impact', href: '#impact' },
  { id: 'capabilities', number: '04', label: 'Pillars', href: '#capabilities' },
  { id: 'mandate', number: '05', label: 'Mandate', href: '#mandate' },
  { id: 'work', number: '06', label: 'Work', href: '#signature-work' },
  { id: 'advisory', number: '07', label: 'Advisory', href: '#advisory' },
  { id: 'perspectives', number: '08', label: 'Perspectives', href: '#perspectives' },
  { id: 'journey', number: '09', label: 'Journey', href: '#journey' },
  { id: 'contact', number: '10', label: 'Contact', href: '#contact' },
  { id: 'resume', number: '11', label: 'Resume PDF', href: resumeHref, external: true },
  { id: 'linkedin', number: '12', label: 'LinkedIn', href: contacts.linkedin, external: true },
] as const

export const sectionIds = [
  'home',
  'overview',
  'impact',
  'capabilities',
  'mandate',
  'signature-work',
  'advisory',
  'perspectives',
  'journey',
  'contact',
] as const

export const sectionLabels: Record<(typeof sectionIds)[number], string> = {
  home: 'Home',
  overview: 'Overview',
  impact: 'Impact',
  capabilities: 'Pillars',
  mandate: 'Mandate',
  'signature-work': 'Work',
  advisory: 'Advisory',
  perspectives: 'Perspectives',
  journey: 'Journey',
  contact: 'Contact',
}
