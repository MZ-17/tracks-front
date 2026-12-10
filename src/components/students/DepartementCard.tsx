import type { Departement } from '../../models/academique';

interface DepartementCardProps {
  departement: Departement;
  nbFilieres?: number;
}

function DepartementCard({ departement, nbFilieres }: DepartementCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold tracking-wide text-slate-600">
        {departement.sigle_departement ?? departement.id_departement}
      </span>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{departement.nom_departement}</h3>
      <p className="mt-2 text-sm text-slate-600">
        {departement.description_departement ?? 'Description non renseignée'}
      </p>
      {typeof nbFilieres === 'number' && (
        <p className="mt-3 text-xs font-medium text-slate-500">
          {nbFilieres} filière{nbFilieres > 1 ? 's' : ''}
        </p>
      )}
    </article>
  );
}

export default DepartementCard;