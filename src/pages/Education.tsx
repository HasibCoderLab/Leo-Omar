import { EducationShowcase } from '../components/EducationShowcase'
import { School } from '../components/School'

export function Education() {
  return (
    <div className="pt-[var(--header-h)]">
      <School />
      <EducationShowcase />
    </div>
  )
}
