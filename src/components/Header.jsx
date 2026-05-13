import { BadgeCheck, Building2 } from 'lucide-react'

export function Header() {
  return (
    <header className="app-header">
      <div className="brand-mark" aria-hidden="true">
        <Building2 size={24} />
      </div>
      <div className="brand-copy">
        <p className="eyebrow">Singapore building carbon tool</p>
        <h1>Building Carbon Calculator</h1>
      </div>
      <div className="header-badges">
        <span>
          <BadgeCheck size={14} /> Green Mark 2021
        </span>
      </div>
    </header>
  )
}
