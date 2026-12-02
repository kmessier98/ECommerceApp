import { Link } from 'react-router-dom'
import { messagesErreur } from '@/lib/api-client'
import { useCommandes } from '../api'
import { CommandeLigne } from './CommandeLigne'

export function CommandesPage() {
  const { data: commandes, isPending, isError, error } = useCommandes()

  return (
    <>
      <header className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold tracking-tight">Mes commandes</h1>
      </header>

      {isPending ? (
        <p className="text-sm text-stone-500">Chargement…</p>
      ) : isError ? (
        <p role="alert" className="text-sm text-stone-500">
          {messagesErreur(error).join(' ')}
        </p>
      ) : commandes.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
          <p>Vous n’avez encore passé aucune commande.</p>
          <Link
            to="/catalogue"
            className="text-brique mt-4 inline-block text-xs font-semibold underline underline-offset-2"
          >
            Découvrir le catalogue
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {commandes.map((commande) => (
            <CommandeLigne key={commande.id} commande={commande} />
          ))}
        </div>
      )}
    </>
  )
}
