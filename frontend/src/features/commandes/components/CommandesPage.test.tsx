import { screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/render'
import type { Commande } from '../types'
import { CommandesPage } from './CommandesPage'

// fr-CA prices use no-break spaces before "$": normalize them for readable assertions.
const texte = (el: HTMLElement) => el.textContent?.replace(/\s/g, ' ')

const commandes: Commande[] = [
  {
    id: 7,
    statut: 'Payee',
    dateCreation: '2026-10-21T18:11:43',
    datePaiement: '2026-10-21T18:18:25',
    sousTotal: 108,
    livraison: 0,
    tps: 5.4,
    tvq: 10.77,
    total: 124.17,
    articles: [
      {
        produitId: 1,
        nomProduit: 'Tuque en laine mérinos',
        prixUnitaire: 38,
        quantite: 2,
        imageUrl: '/images/tuque.webp',
      },
      {
        produitId: 2,
        nomProduit: 'Tasse en grès émaillé',
        prixUnitaire: 32,
        quantite: 1,
        imageUrl: '/images/tasse.webp',
      },
    ],
  },
  {
    id: 4,
    statut: 'EnAttente',
    dateCreation: '2026-09-12T10:00:00',
    datePaiement: null,
    sousTotal: 32,
    livraison: 9.99,
    tps: 2.1,
    tvq: 4.19,
    total: 48.28,
    articles: [
      {
        produitId: 2,
        nomProduit: 'Tasse en grès émaillé',
        prixUnitaire: 32,
        quantite: 1,
        imageUrl: '/images/tasse.webp',
      },
    ],
  },
]

/** Answers GET /api/commandes with `reponse`. */
function mockApi(reponse: () => Response) {
  vi.stubGlobal('fetch', vi.fn().mockImplementation(() => Promise.resolve(reponse())))
}

function renderPage() {
  return renderWithProviders(
    <MemoryRouter>
      <CommandesPage />
    </MemoryRouter>,
  )
}

afterEach(() => vi.unstubAllGlobals())

describe('CommandesPage', () => {
  it('renders every order with its date, items, total and status', async () => {
    mockApi(() => new Response(JSON.stringify(commandes)))
    renderPage()

    const lignes = await screen.findAllByRole('article')
    expect(lignes).toHaveLength(2)

    const premiere = within(lignes[0]!)
    expect(premiere.getByRole('heading', { level: 2 })).toHaveTextContent('7')
    expect(premiere.getByText('21 oct. 2026')).toBeInTheDocument()
    expect(premiere.getByText('3 articles')).toBeInTheDocument()
    expect(texte(premiere.getByText(/124,17/))).toBe('124,17 $')
    expect(premiere.getByText('Payée')).toBeInTheDocument()

    expect(within(lignes[1]!).getByText('1 article')).toBeInTheDocument()
  })

  it('invites to shop when there is no order yet', async () => {
    mockApi(() => new Response(JSON.stringify([])))
    renderPage()

    expect(await screen.findByText(/aucune commande/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Découvrir le catalogue' })).toHaveAttribute(
      'href',
      '/catalogue',
    )
  })

  it('shows the API error', async () => {
    mockApi(() => new Response(JSON.stringify({ errors: ['Erreur serveur'] }), { status: 500 }))
    renderPage()

    expect(await screen.findByRole('alert')).toHaveTextContent('Erreur serveur')
  })
})
