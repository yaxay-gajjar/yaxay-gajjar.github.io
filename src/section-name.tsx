export function SectionName({ children }: { children: string }) {
  return (
    <p className="eyebrow section-name">
      <i />
      <span className="section-name-stage">
        <span className="section-name-depth" aria-hidden="true">
          {children}
        </span>
        <span className="section-name-face">{children}</span>
      </span>
    </p>
  )
}
