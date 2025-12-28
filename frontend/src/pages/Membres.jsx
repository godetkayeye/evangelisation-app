import React, { useEffect, useState } from 'react'
import { membresApi } from '../services/api'
import { Plus, Edit, Trash2, Search } from 'lucide-react'

const Membres = () => {
  const [membres, setMembres] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingMembre, setEditingMembre] = useState(null)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    statut: 'actif',
    notes: '',
  })

  useEffect(() => {
    loadMembres()
  }, [])

  const loadMembres = async () => {
    try {
      const response = await membresApi.getAll()
      console.log('Réponse API:', response)
      console.log('response.data:', response.data)
      // S'assurer que response.data est un tableau
      let data = response.data
      // Si response.data n'est pas un tableau, essayer response.data.data
      if (!Array.isArray(data) && data && Array.isArray(data.data)) {
        data = data.data
      }
      // Si ce n'est toujours pas un tableau, utiliser un tableau vide
      data = Array.isArray(data) ? data : []
      console.log('Données finales:', data)
      setMembres(data)
    } catch (error) {
      console.error('Erreur lors du chargement des membres:', error)
      console.error('Détails de l\'erreur:', error.response)
      setMembres([]) // Initialiser avec un tableau vide en cas d'erreur
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      if (editingMembre) {
        await membresApi.update(editingMembre.id, formData)
      } else {
        await membresApi.create(formData)
      }
      setShowModal(false)
      setEditingMembre(null)
      setFormData({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        adresse: '',
        statut: 'actif',
        notes: '',
      })
      loadMembres()
    } catch (error) {
      console.error('Erreur:', error)
      const errorMessage = error.response?.data?.error || 
                          error.response?.data?.message || 
                          error.message || 
                          'Une erreur est survenue lors de la création du membre'
      setError(errorMessage)
    }
  }

  const handleEdit = (membre) => {
    setEditingMembre(membre)
    setFormData({
      nom: membre.nom,
      prenom: membre.prenom,
      email: membre.email,
      telephone: membre.telephone || '',
      adresse: membre.adresse || '',
      statut: membre.statut,
      notes: membre.notes || '',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce membre ?')) {
      try {
        await membresApi.delete(id)
        loadMembres()
      } catch (error) {
        console.error('Erreur:', error)
      }
    }
  }

  const filteredMembres = Array.isArray(membres) ? membres.filter(
    (m) =>
      m?.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m?.prenom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m?.email?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : []

  if (loading) {
    return <div className="text-center py-8">Chargement...</div>
  }

  console.log('État membres:', membres)
  console.log('Nombre de membres:', membres.length)
  console.log('filteredMembres:', filteredMembres)
  console.log('Nombre filtré:', filteredMembres.length)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Membres</h1>
          <p className="text-gray-600 mt-2">Gestion des membres du département</p>
        </div>
        <button
          onClick={() => {
            setEditingMembre(null)
            setFormData({
              nom: '',
              prenom: '',
              email: '',
              telephone: '',
              adresse: '',
              statut: 'actif',
              notes: '',
            })
            setShowModal(true)
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouveau Membre
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher un membre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Téléphone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date d'adhésion</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredMembres.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                  {membres.length === 0 ? 'Aucun membre trouvé' : 'Aucun résultat pour votre recherche'}
                </td>
              </tr>
            ) : (
              filteredMembres.map((membre) => (
                <tr key={membre.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {membre.prenom} {membre.nom}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{membre.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{membre.telephone || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        membre.statut === 'actif'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {membre.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {membre.dateAdhesion ? new Date(membre.dateAdhesion).toLocaleDateString('fr-FR') : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleEdit(membre)}
                      className="text-primary-600 hover:text-primary-900 mr-4"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(membre.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              {editingMembre ? 'Modifier le membre' : 'Nouveau membre'}
            </h2>
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Nom</label>
                <input
                  type="text"
                  required
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Prénom</label>
                <input
                  type="text"
                  required
                  value={formData.prenom}
                  onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Téléphone</label>
                <input
                  type="tel"
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Statut</label>
                <select
                  value={formData.statut}
                  onChange={(e) => setFormData({ ...formData, statut: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="actif">Actif</option>
                  <option value="inactif">Inactif</option>
                  <option value="suspendu">Suspendu</option>
                </select>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingMembre(null)
                    setError(null)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {editingMembre ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Membres

