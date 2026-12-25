type VisualProps = { title: string }

export function OnboardingVisual({ title }: VisualProps) {
  return (
    <svg className="case-visual" viewBox="0 0 560 420" role="img" aria-label={title}>
      <defs>
        <linearGradient id="onb-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9800" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ff9800" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="560" height="420" rx="22" fill="#0c0c0c" />
      <rect x="1" y="1" width="558" height="418" rx="21" fill="none" stroke="#ffffff18" />
      <circle cx="430" cy="90" r="120" fill="url(#onb-glow)" />
      <text x="28" y="38" fill="#c9bda9" fontFamily="Montserrat, sans-serif" fontSize="11" letterSpacing="1.6">
        GROUP ONBOARDING
      </text>
      {['ASI', 'ASM', 'ASB', 'ASAM', 'ASCE'].map((code, i) => (
        <g key={code} transform={`translate(${28 + i * 102}, 58)`}>
          <rect width="90" height="54" rx="10" fill="#161616" stroke="#ffffff16" />
          <circle cx="16" cy="18" r="4" fill="#ff9800" />
          <text x="28" y="22" fill="#f4f1ed" fontFamily="Poppins, sans-serif" fontSize="13" fontWeight="600">
            {code}
          </text>
          <text x="14" y="40" fill="#a9a59e" fontFamily="Montserrat, sans-serif" fontSize="10">
            Intake
          </text>
        </g>
      ))}
      <path d="M73 112 V148 H487 V112" fill="none" stroke="#ff980038" strokeWidth="1.5" />
      <path d="M280 148 V176" fill="none" stroke="#ff9800" strokeWidth="1.5" />
      <rect x="148" y="176" width="264" height="78" rx="14" fill="#14110c" stroke="#ff980038" />
      <text x="172" y="208" fill="#ffb34d" fontFamily="Montserrat, sans-serif" fontSize="11" letterSpacing="1.4">
        EMPLOYEE CODE
      </text>
      <text x="172" y="234" fill="#f4f1ed" fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="600">
        Prefix / Initials / 0001
      </text>
      <rect x="48" y="286" width="210" height="96" rx="14" fill="#121212" stroke="#ffffff16" />
      <text x="68" y="318" fill="#c9bda9" fontFamily="Montserrat, sans-serif" fontSize="11" letterSpacing="1.3">
        PDF ARCHIVE
      </text>
      <text x="68" y="346" fill="#d6d6d6" fontFamily="Montserrat, sans-serif" fontSize="13">
        Joining file complete
      </text>
      <text x="68" y="366" fill="#a9a59e" fontFamily="Montserrat, sans-serif" fontSize="12">
        before the person is active
      </text>
      <rect x="302" y="286" width="210" height="96" rx="14" fill="#121212" stroke="#ffffff16" />
      <text x="322" y="318" fill="#c9bda9" fontFamily="Montserrat, sans-serif" fontSize="11" letterSpacing="1.3">
        MASTER REGISTER
      </text>
      <text x="322" y="346" fill="#d6d6d6" fontFamily="Montserrat, sans-serif" fontSize="13">
        One source across
      </text>
      <text x="322" y="366" fill="#a9a59e" fontFamily="Montserrat, sans-serif" fontSize="12">
        five group companies
      </text>
    </svg>
  )
}

export function ComplianceVisual({ title }: VisualProps) {
  const rows = [
    ['PF', 'Returns, ECR, and member records'],
    ['ESIC', 'Coverage, contributions, and exits'],
    ['Labour law', 'Registers, notices, and inspection files'],
    ['Payroll', 'Attendance aligned to the employee master'],
  ]
  return (
    <svg className="case-visual" viewBox="0 0 560 420" role="img" aria-label={title}>
      <rect width="560" height="420" rx="22" fill="#100e0b" />
      <rect x="1" y="1" width="558" height="418" rx="21" fill="none" stroke="#c39b5e40" />
      <text x="28" y="38" fill="#c9bda9" fontFamily="Montserrat, sans-serif" fontSize="11" letterSpacing="1.6">
        AUDIT READINESS
      </text>
      <text x="28" y="78" fill="#f4f1ed" fontFamily="Poppins, sans-serif" fontSize="26" fontWeight="600">
        Zero findings
      </text>
      <text x="28" y="104" fill="#a9a59e" fontFamily="Montserrat, sans-serif" fontSize="13">
        PF, ESIC and labour-law audits
      </text>
      {rows.map((row, i) => (
        <g key={row[0]} transform={`translate(28, ${128 + i * 64})`}>
          <rect width="504" height="54" rx="12" fill="#18140e" stroke="#ffffff12" />
          <rect x="0" y="0" width="4" height="54" rx="2" fill="#ff9800" />
          <text x="24" y="24" fill="#ffb34d" fontFamily="Poppins, sans-serif" fontSize="14" fontWeight="600">
            {row[0]}
          </text>
          <text x="24" y="42" fill="#d0cec9" fontFamily="Montserrat, sans-serif" fontSize="12">
            {row[1]}
          </text>
          <circle cx="476" cy="27" r="8" fill="none" stroke="#ff9800" />
          <path d="M472 27.5 l3 3 6-7" fill="none" stroke="#ff9800" strokeWidth="1.6" />
        </g>
      ))}
    </svg>
  )
}

export function HiringVisual({ title }: VisualProps) {
  const steps = [
    ['01', 'Role benchmark'],
    ['02', 'Structured screen'],
    ['03', 'Interview panel'],
    ['04', 'Offer and joining'],
  ]
  return (
    <svg className="case-visual" viewBox="0 0 560 420" role="img" aria-label={title}>
      <rect width="560" height="420" rx="22" fill="#0d100c" />
      <rect x="1" y="1" width="558" height="418" rx="21" fill="none" stroke="#ffffff16" />
      <text x="28" y="38" fill="#c9bda9" fontFamily="Montserrat, sans-serif" fontSize="11" letterSpacing="1.6">
        ELYSIUM.INDIA · HIRING
      </text>
      <text x="28" y="88" fill="#ff9800" fontFamily="Poppins, sans-serif" fontSize="46" fontWeight="700">
        30%
      </text>
      <text x="132" y="74" fill="#f4f1ed" fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="600">
        faster time-to-hire
      </text>
      <text x="132" y="98" fill="#a9a59e" fontFamily="Montserrat, sans-serif" fontSize="13">
        Dec 2019 – Mar 2025
      </text>
      {steps.map((step, i) => (
        <g key={step[0]} transform={`translate(${28 + (i % 2) * 256}, ${140 + Math.floor(i / 2) * 120})`}>
          <rect width="240" height="100" rx="16" fill="#11130f" stroke="#ffffff14" />
          <text x="20" y="36" fill="#ff9800" fontFamily="Montserrat, sans-serif" fontSize="12" letterSpacing="1.4">
            {step[0]}
          </text>
          <text x="20" y="66" fill="#f4f1ed" fontFamily="Poppins, sans-serif" fontSize="18" fontWeight="600">
            {step[1]}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function CaseVisual({ id, title }: { id: string; title: string }) {
  if (id === 'compliance') return <ComplianceVisual title={title} />
  if (id === 'hiring') return <HiringVisual title={title} />
  return <OnboardingVisual title={title} />
}
