import React, { useEffect, useState } from 'react'
import { swotApi } from '../services/api'
import { Plus, Edit, Trash2, Search, TrendingUp } from 'lucide-react'

const Swot = () => {
  const [swotItems, setSwotItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingSwot, setEditingSwot] = useState(null)
  const [formData, setFormData] = useState({
    categorie: 'forces',
    description: '',
    priorite: 'moyenne',
    dateCreation: '',
  })

  useEffect(() => {
    loadSwot()
  }, [])

  const loadSwot = async () => {
    try {
      const response = await swotApi.getAll()
      const data = Array.isArray(response.data) ? response.data : []
      setSwotItems(data)
    } catch (error) {
      console.error('Erreur:', error)
      setSwotItems([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingSwot) {
        await swotApi.update(editingSwot.id, formData)
      } else {
        await swotApi.create(formData)
      }
      setShowModal(false)
      setEditingSwot(null)
      setFormData({
        categorie: 'forces',
        description: '',
        priorite: 'moyenne',
        dateCreation: '',
      })
      loadSwot()
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const handleEdit = (swot) => {
    setEditingSwot(swot)
    setFormData({
      categorie: swot.categorie || 'forces',
      description: swot.description || '',
      priorite: swot.priorite || 'moyenne',
      dateCreation: swot.dateCreation ? swot.dateCreation.split('T')[0] : '',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet élément SWOT ?')) {
      try {
        await swotApi.delete(id)
        loadSwot()
      } catch (error) {
        console.error('Erreur:', error)
      }
    }
  }

  const filteredSwot = Array.isArray(swotItems) ? swotItems.filter(
    (s) =>
      s?.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s?.categorie?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : []

  const groupedSwot = {
    forces: filteredSwot.filter((s) => s.categorie === 'forces'),
    faiblesses: filteredSwot.filter((s) => s.categorie === 'faiblesses'),
    opportunites: filteredSwot.filter((s) => s.categorie === 'opportunites'),
    menaces: filteredSwot.filter((s) => s.categorie === 'menaces'),
  }

  if (loading) {
    return <div className="text-center py-8">Chargement...</div>
  }

  const categoryColors = {
    forces: 'bg-green-50 border-green-200',
    faiblesses: 'bg-red-50 border-red-200',
    opportunites: 'bg-blue-50 border-blue-200',
    menaces: 'bg-yellow-50 border-yellow-200',
  }

  const categoryTitles = {
    forces: 'Forces',
    faiblesses: 'Faiblesses',
    opportunites: 'Opportunités',
    menaces: 'Menaces',
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analyse SWOT</h1>
          <p className="text-gray-600 mt-2">Analyse des forces, faiblesses, opportunités et menaces</p>
        </div>
        <button
          onClick={() => {
            setEditingSwot(null)
            setFormData({
              categorie: 'forces',
              description: '',
              priorite: 'moyenne',
              dateCreation: '',
            })
            setShowModal(true)
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouvel Élément
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(groupedSwot).map(([categorie, items]) => (
          <div
            key={categorie}
            className={`rounded-lg border-2 p-6 ${categoryColors[categorie] || 'bg-gray-50 border-gray-200'}`}
          >
            <h2 className="text-xl font-bold mb-4 text-gray-900">{categoryTitles[categorie]}</h2>
            <div className="space-y-3">
              {items.length === 0 ? (
                <p className="text-gray-500 text-sm">Aucun élément</p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 flex justify-between items-start"
                  >
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{item.description}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            item.priorite === 'haute'
                              ? 'bg-red-100 text-red-800'
                              : item.priorite === 'basse'
                              ? 'bg-gray-100 text-gray-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {item.priorite}
                        </span>
                        {item.dateCreation && (
                          <span className="text-xs text-gray-500">
                            {new Date(item.dateCreation).toLocaleDateString('fr-FR')}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">
              {editingSwot ? 'Modifier l\'élément SWOT' : 'Nouvel élément SWOT'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Catégorie *</label>
                <select
                  required
                  value={formData.categorie}
                  onChange={(e) => setFormData({ ...formData, categorie: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="forces">Forces</option>
                  <option value="faiblesses">Faiblesses</option>
                  <option value="opportunites">Opportunités</option>
                  <option value="menaces">Menaces</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description *</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="4"
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Décrivez l'élément SWOT..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Priorité</label>
                  <select
                    value={formData.priorite}
                    onChange={(e) => setFormData({ ...formData, priorite: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  >
                    <option value="haute">Haute</option>
                    <option value="moyenne">Moyenne</option>
                    <option value="basse">Basse</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date de création</label>
                  <input
                    type="date"
                    value={formData.dateCreation}
                    onChange={(e) => setFormData({ ...formData, dateCreation: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingSwot(null)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {editingSwot ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Swot

