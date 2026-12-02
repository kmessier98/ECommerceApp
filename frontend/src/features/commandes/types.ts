export type StatutCommande = 'EnAttente' | 'Payee' | 'Annulee'

export interface Commande {
  id: number
  statut: StatutCommande
  dateCreation: string
  datePaiement: string | null
  sousTotal: number
  livraison: number
  tps: number
  tvq: number
  total: number
  articles: LigneCommande[]
}

export interface LigneCommande {
  produitId: number
  nomProduit: string
  prixUnitaire: number
  quantite: number
  imageUrl: string
}

export interface SessionPaiement {
  url: string
}
