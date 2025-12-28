import React, { useEffect, useState } from 'react'
import { budgetsApi } from '../services/api'
import { Plus, Edit, Trash2, Search, DollarSign } from 'lucide-react'

const Budgets = () => {
  const [budgets, setBudgets] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingBudget, setEditingBudget] = useState(null)
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    montantPrevu: 0,
    montantDepense: 0,
    dateDebut: '',
    dateFin: '',
    statut: 'planifie',
  })

  useEffect(() => {
    loadBudgets()
  }, [])

  const loadBudgets = async () => {
    try {
      const response = await budgetsApi.getAll()
      const data = Array.isArray(response.data) ? response.data : []
      setBudgets(data)
    } catch (error) {
      console.error('Erreur:', error)
      setBudgets([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingBudget) {
        await budgetsApi.update(editingBudget.id, formData)
      } else {
        await budgetsApi.create(formData)
      }
      setShowModal(false)
      setEditingBudget(null)
      setFormData({
        titre: '',
        description: '',
        montantPrevu: 0,
        montantDepense: 0,
        dateDebut: '',
        dateFin: '',
        statut: 'planifie',
      })
      loadBudgets()
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const handleEdit = (budget) => {
    setEditingBudget(budget)
    setFormData({
      titre: budget.titre,
      description: budget.description || '',
      montantPrevu: budget.montantPrevu || 0,
      montantDepense: budget.montantDepense || 0,
      dateDebut: budget.dateDebut ? budget.dateDebut.split('T')[0] : '',
      dateFin: budget.dateFin ? budget.dateFin.split('T')[0] : '',
      statut: budget.statut || 'planifie',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce budget ?')) {
      try {
        await budgetsApi.delete(id)
        loadBudgets()
      } catch (error) {
        console.error('Erreur:', error)
      }
    }
  }

  const filteredBudgets = Array.isArray(budgets) ? budgets.filter((b) =>
    b?.titre?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : []

  if (loading) {
    return <div className="text-center py-8">Chargement...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Budgets</h1>
          <p className="text-gray-600 mt-2">Gestion des budgets du département</p>
        </div>
        <button
          onClick={() => {
            setEditingBudget(null)
            setFormData({
              titre: '',
              description: '',
              montantPrevu: 0,
              montantDepense: 0,
              dateDebut: '',
              dateFin: '',
              statut: 'planifie',
            })
            setShowModal(true)
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouveau Budget
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher un budget..."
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Montant Prévu</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Montant Dépensé</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Écart</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Période</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredBudgets.map((budget) => {
              const ecart = (budget.montantPrevu || 0) - (budget.montantDepense || 0)
              return (
                <tr key={budget.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{budget.titre}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {(budget.montantPrevu || 0).toLocaleString()} €
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {(budget.montantDepense || 0).toLocaleString()} €
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={ecart >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {ecart.toLocaleString()} €
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {budget.dateDebut && budget.dateFin
                      ? `${new Date(budget.dateDebut).toLocaleDateString('fr-FR')} - ${new Date(budget.dateFin).toLocaleDateString('fr-FR')}`
                      : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        budget.statut === 'approuve'
                          ? 'bg-green-100 text-green-800'
                          : budget.statut === 'rejete'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {budget.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleEdit(budget)}
                      className="text-primary-600 hover:text-primary-900 mr-4"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(budget.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">
              {editingBudget ? 'Modifier le budget' : 'Nouveau budget'}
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
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Montant Prévu (€) *</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={formData.montantPrevu}
                    onChange={(e) => setFormData({ ...formData, montantPrevu: parseFloat(e.target.value) || 0 })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Montant Dépensé (€)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.montantDepense}
                    onChange={(e) => setFormData({ ...formData, montantDepense: parseFloat(e.target.value) || 0 })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date de début</label>
                  <input
                    type="date"
                    value={formData.dateDebut}
                    onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date de fin</label>
                  <input
                    type="date"
                    value={formData.dateFin}
                    onChange={(e) => setFormData({ ...formData, dateFin: e.target.value })}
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
                  <option value="planifie">Planifié</option>
                  <option value="approuve">Approuvé</option>
                  <option value="rejete">Rejeté</option>
                  <option value="cloture">Clôturé</option>
                </select>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingBudget(null)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {editingBudget ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Budgets

