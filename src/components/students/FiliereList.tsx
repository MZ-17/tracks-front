import type { Filiere } from '../../models/academique'

type FiliereListProps = {
  filieres: Filiere[]
  loading: boolean
  error: string | null
}

function FiliereList({ filieres, loading, error }: FiliereListProps) {
  if (loading) {
    return <p className="text-center text-slate-500">Chargement...</p>
  }

  if (error) {
    return <p role="alert" className="text-center text-red-600">{error}</p>
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Filières</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filieres.map((filiere) => (
          <article
            key={filiere.code_filiere}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold tracking-wide text-slate-600">
              {filiere.code_filiere}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">{filiere.nom_filiere}</h3>
            <p className="mt-2 text-sm text-slate-600">
              {filiere.departement?.nom_departement ?? 'Département non renseigné'}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default FiliereList