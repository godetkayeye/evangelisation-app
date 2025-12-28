import React, { useEffect, useState } from 'react'
import { formationsApi } from '../services/api'
import { Plus, Edit, Trash2, Search, BookOpen } from 'lucide-react'

const Formations = () => {
  const [formations, setFormations] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingFormation, setEditingFormation] = useState(null)
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    formateur: '',
    dateFormation: '',
    duree: 0,
    nombreParticipants: 0,
    statut: 'planifie',
  })

  useEffect(() => {
    loadFormations()
  }, [])

  const loadFormations = async () => {
    try {
      const response = await formationsApi.getAll()
      const data = Array.isArray(response.data) ? response.data : []
      setFormations(data)
    } catch (error) {
      console.error('Erreur:', error)
      setFormations([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingFormation) {
        await formationsApi.update(editingFormation.id, formData)
      } else {
        await formationsApi.create(formData)
      }
      setShowModal(false)
      setEditingFormation(null)
      setFormData({
        titre: '',
        description: '',
        formateur: '',
        dateFormation: '',
        duree: 0,
        nombreParticipants: 0,
        statut: 'planifie',
      })
      loadFormations()
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const handleEdit = (formation) => {
    setEditingFormation(formation)
    setFormData({
      titre: formation.titre,
      description: formation.description || '',
      formateur: formation.formateur || '',
      dateFormation: formation.dateFormation ? formation.dateFormation.split('T')[0] : '',
      duree: formation.duree || 0,
      nombreParticipants: formation.nombreParticipants || 0,
      statut: formation.statut || 'planifie',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette formation ?')) {
      try {
        await formationsApi.delete(id)
        loadFormations()
      } catch (error) {
        console.error('Erreur:', error)
      }
    }
  }

  const filteredFormations = Array.isArray(formations) ? formations.filter(
    (f) =>
      f?.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (f?.formateur && f.formateur.toLowerCase().includes(searchTerm.toLowerCase()))
  ) : []

  if (loading) {
    return <div className="text-center py-8">Chargement...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Formations</h1>
          <p className="text-gray-600 mt-2">Gestion des formations du département</p>
        </div>
        <button
          onClick={() => {
            setEditingFormation(null)
            setFormData({
              titre: '',
              description: '',
              formateur: '',
              dateFormation: '',
              duree: 0,
              nombreParticipants: 0,
              statut: 'planifie',
            })
            setShowModal(true)
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouvelle Formation
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher une formation..."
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Titre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Formateur</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durée (h)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Participants</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredFormations.map((formation) => (
              <tr key={formation.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{formation.titre}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formation.formateur || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formation.dateFormation ? new Date(formation.dateFormation).toLocaleDateString('fr-FR') : '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formation.duree || 0}h</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formation.nombreParticipants || 0}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      formation.statut === 'termine'
                        ? 'bg-green-100 text-green-800'
                        : formation.statut === 'en_cours'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {formation.statut}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => handleEdit(formation)}
                    className="text-primary-600 hover:text-primary-900 mr-4"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(formation.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">
              {editingFormation ? 'Modifier la formation' : 'Nouvelle formation'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Titre *</label>
                <input
                  type="text"
                  required
                  value={formData.titre}
                  onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Formateur</label>
                <input
                  type="text"
                  value={formData.formateur}
                  onChange={(e) => setFormData({ ...formData, formateur: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date de formation</label>
                  <input
                    type="date"
                    value={formData.dateFormation}
                    onChange={(e) => setFormData({ ...formData, dateFormation: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Durée (heures)</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.duree}
                    onChange={(e) => setFormData({ ...formData, duree: parseInt(e.target.value) || 0 })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Nombre de participants</label>
                <input
                  type="number"
                  min="0"
                  value={formData.nombreParticipants}
                  onChange={(e) => setFormData({ ...formData, nombreParticipants: parseInt(e.target.value) || 0 })}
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
                  <option value="planifie">Planifié</option>
                  <option value="en_cours">En cours</option>
                  <option value="termine">Terminé</option>
                  <option value="annule">Annulé</option>
                </select>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingFormation(null)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {editingFormation ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Formations

