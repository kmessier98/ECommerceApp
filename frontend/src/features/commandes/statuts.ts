import type { StatutCommande } from './types'

interface InfoStatut {
  /** Tailwind classes for the status pill. */
  classes: string
  libelle: string
}

export const STATUTS: Record<StatutCommande, InfoStatut> = {
  EnAttente: {
    classes: 'bg-[#e3eaf3] text-[#2c4a6b]',
    libelle: 'En attente',
  },
  Payee: {
    classes: ' bg-[#dfeee4] text-[#2f6b45]',
    libelle: 'Payée',
  },
  Annulee: { classes: 'bg-stone-200 text-stone-700', libelle: 'annulée' },
}
