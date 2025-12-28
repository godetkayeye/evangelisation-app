import React, { useEffect, useState } from 'react'
import { engagementsApi } from '../services/api'
import { Plus, Edit, Trash2, Search, Activity } from 'lucide-react'

const Engagements = () => {
  const [engagements, setEngagements] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingEngagement, setEditingEngagement] = useState(null)
  const [formData, setFormData] = useState({
    membreId: '',
    typeEngagement: 'participation',
    dateEngagement: '',
    tauxReponse: 0,
    statut: 'actif',
    notes: '',
  })

  useEffect(() => {
    loadEngagements()
  }, [])

  const loadEngagements = async () => {
    try {
      const response = await engagementsApi.getAll()
      const data = Array.isArray(response.data) ? response.data : []
      setEngagements(data)
    } catch (error) {
      console.error('Erreur:', error)
      setEngagements([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingEngagement) {
        await engagementsApi.update(editingEngagement.id, formData)
      } else {
        await engagementsApi.create(formData)
      }
      setShowModal(false)
      setEditingEngagement(null)
      setFormData({
        membreId: '',
        typeEngagement: 'participation',
        dateEngagement: '',
        tauxReponse: 0,
        statut: 'actif',
        notes: '',
      })
      loadEngagements()
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const handleEdit = (engagement) => {
    setEditingEngagement(engagement)
    setFormData({
      membreId: engagement.membreId || '',
      typeEngagement: engagement.typeEngagement || 'participation',
      dateEngagement: engagement.dateEngagement ? engagement.dateEngagement.split('T')[0] : '',
      tauxReponse: engagement.tauxReponse || 0,
      statut: engagement.statut || 'actif',
      notes: engagement.notes || '',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet engagement ?')) {
      try {
        await engagementsApi.delete(id)
        loadEngagements()
      } catch (error) {
        console.error('Erreur:', error)
      }
    }
  }

  const filteredEngagements = Array.isArray(engagements) ? engagements.filter((e) =>
    e?.typeEngagement?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : []

  if (loading) {
    return <div className="text-center py-8">Chargement...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Engagements</h1>
          <p className="text-gray-600 mt-2">Gestion des engagements des membres</p>
        </div>
        <button
          onClick={() => {
            setEditingEngagement(null)
            setFormData({
              membreId: '',
              typeEngagement: 'participation',
              dateEngagement: '',
              tauxReponse: 0,
              statut: 'actif',
              notes: '',
            })
            setShowModal(true)
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouvel Engagement
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher un engagement..."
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Membre ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Taux de Réponse</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredEngagements.map((engagement) => (
              <tr key={engagement.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{engagement.typeEngagement || '-'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {engagement.membreId || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900 mr-2">
                      {engagement.tauxReponse || 0}%
                    </span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${engagement.tauxReponse || 0}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {engagement.dateEngagement
                    ? new Date(engagement.dateEngagement).toLocaleDateString('fr-FR')
                    : '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      engagement.statut === 'actif'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {engagement.statut}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => handleEdit(engagement)}
                    className="text-primary-600 hover:text-primary-900 mr-4"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(engagement.id)}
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
              {editingEngagement ? 'Modifier l\'engagement' : 'Nouvel engagement'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Type d'engagement *</label>
                <select
                  required
                  value={formData.typeEngagement}
                  onChange={(e) => setFormData({ ...formData, typeEngagement: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="participation">Participation</option>
                  <option value="volontariat">Volontariat</option>
                  <option value="leadership">Leadership</option>
                  <option value="don">Don</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">ID Membre</label>
                <input
                  type="number"
                  value={formData.membreId}
                  onChange={(e) => setFormData({ ...formData, membreId: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date</label>
                  <input
                    type="date"
                    value={formData.dateEngagement}
                    onChange={(e) => setFormData({ ...formData, dateEngagement: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Taux de réponse (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.tauxReponse}
                    onChange={(e) => setFormData({ ...formData, tauxReponse: parseInt(e.target.value) || 0 })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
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
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows="3"
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingEngagement(null)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {editingEngagement ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Engagements

