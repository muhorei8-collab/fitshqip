// Detajet e faqes "Si bëhet". Burimi i përbashkët për bibliotekën e klientit, ndërtuesin e rutinave
// dhe ndërtuesin e programeve të trajnerit. Të dhënat ndahen sipas grupit muskulor (lib/exercise-details-*.ts).
// Ushtrimet pa hyrje shfaqen me tekstin bazë dhe shënohen "detajet e plota: të paplotësuara".

import { PATTERNS, type ExerciseDetail } from './exercise-detail-types'
import { SHOULDER_DETAILS } from './exercise-details-shoulders'
import { CHEST_DETAILS } from './exercise-details-chest'
import { BACK_DETAILS } from './exercise-details-back'
import { BICEPS_DETAILS } from './exercise-details-biceps'
import { TRICEPS_DETAILS } from './exercise-details-triceps'
import { LEG_DETAILS } from './exercise-details-legs'
import { CORE_DETAILS } from './exercise-details-core'
import { CARDIO_DETAILS } from './exercise-details-cardio'
import { TRAP_DETAILS } from './exercise-details-traps'
import { FOREARM_DETAILS } from './exercise-details-forearms'

export * from './exercise-detail-types'

const DETAILS: Record<string, ExerciseDetail> = {
  ...CHEST_DETAILS,
  ...BACK_DETAILS,
  ...SHOULDER_DETAILS,
  ...BICEPS_DETAILS,
  ...TRICEPS_DETAILS,
  ...LEG_DETAILS,
  ...CORE_DETAILS,
  ...CARDIO_DETAILS,
  ...TRAP_DETAILS,
  ...FOREARM_DETAILS,
}

export interface ResolvedDetail extends ExerciseDetail {
  breathing: string
  mistakes: string[]
  tips: string[]
}

export function getExerciseDetail(name: string): ResolvedDetail | undefined {
  const d = DETAILS[name]
  if (!d) return undefined
  const p = PATTERNS[d.pattern]
  return {
    ...d,
    breathing: d.breathing ?? p.breathing,
    mistakes: d.mistakes ?? p.mistakes,
    tips: d.tips ?? p.tips,
  }
}

export const DETAIL_COUNT = Object.keys(DETAILS).length
export function hasDetail(name: string): boolean {
  return name in DETAILS
}
