import { ShieldCheck, UserCheck } from 'lucide-react'
import { FSCA } from './solutions'

/**
 * The two lines shown under a hero's buttons on the pages that sell the
 * product: the licence, as the exact approved sentence, and what the business
 * does not have to build. The sentence comes from one constant, so it can
 * never be reworded page by page.
 */
export const HERO_TRUST = [
  { icon: <ShieldCheck aria-hidden="true" />, label: FSCA },
  { icon: <UserCheck aria-hidden="true" />, label: 'KYC/KYB, wallet screening and Travel Rule handled for you' },
]
