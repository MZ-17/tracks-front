import { useEffect, useState } from 'react'
import axios from 'axios'
import DepartementList from '../components/students/DepartementList'
import FiliereList from '../components/students/FiliereList'
import type { Departement, Filiere } from '../models/academique'


interface DonneesAcademiques {
  departements: Departement[]
  filieres?: Filiere[]
}


export default function Accueil() {
  const [departements, setDepartements] = useState<Departement[]>([])
  const [filieres, setFilieres] = useState<Filiere[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    axios
      .get<DonneesAcademiques>('/data/academique.json')
      .then((res) => {
        setDepartements(res.data.departements)
        setFilieres(res.data.filieres ?? [])
      })
      .catch(() => setError('Impossible de charger les données académiques.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-full bg-gradient-to-b from-emerald-50/60 via-slate-50 to-white pb-12">
      <DepartementList departements={departements} filieres={filieres} loading={loading} error={error} />
      <FiliereList filieres={filieres} loading={loading} error={error} />
    </div>
  )
}