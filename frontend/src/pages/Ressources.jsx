import React, { useEffect, useState } from 'react'
import { ressourcesApi } from '../services/api'
import { Plus, Edit, Trash2, Search, FileText } from 'lucide-react'

const Ressources = () => {
  const [ressources, setRessources] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingRessource, setEditingRessource] = useState(null)
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    type: 'document',
    url: '',
    auteur: '',
    dateCreation: '',
  })

  useEffect(() => {
    loadRessources()
  }, [])

  const loadRessources = async () => {
    try {
      const response = await ressourcesApi.getAll()
      const data = Array.isArray(response.data) ? response.data : []
      setRessources(data)
    } catch (error) {
      console.error('Erreur:', error)
      setRessources([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingRessource) {
        await ressourcesApi.update(editingRessource.id, formData)
      } else {
        await ressourcesApi.create(formData)
      }
      setShowModal(false)
      setEditingRessource(null)
      setFormData({
        titre: '',
        description: '',
        type: 'document',
        url: '',
        auteur: '',
        dateCreation: '',
      })
      loadRessources()
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const handleEdit = (ressource) => {
    setEditingRessource(ressource)
    setFormData({
      titre: ressource.titre,
      description: ressource.description || '',
      type: ressource.type || 'document',
      url: ressource.url || '',
      auteur: ressource.auteur || '',
      dateCreation: ressource.dateCreation ? ressource.dateCreation.split('T')[0] : '',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette ressource ?')) {
      try {
        await ressourcesApi.delete(id)
        loadRessources()
      } catch (error) {
        console.error('Erreur:', error)
      }
    }
  }

  const filteredRessources = Array.isArray(ressources) ? ressources.filter(
    (r) =>
      r?.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r?.type && r.type.toLowerCase().includes(searchTerm.toLowerCase()))
  ) : []

  if (loading) {
    return <div className="text-center py-8">Chargement...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Ressources</h1>
          <p className="text-gray-600 mt-2">Gestion des ressources et documents</p>
        </div>
        <button
          onClick={() => {
            setEditingRessource(null)
            setFormData({
              titre: '',
              description: '',
              type: 'document',
              url: '',
              auteur: '',
              dateCreation: '',
            })
            setShowModal(true)
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouvelle Ressource
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher une ressource..."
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Auteur</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">URL</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredRessources.map((ressource) => (
              <tr key={ressource.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{ressource.titre}</div>
                  {ressource.description && (
                    <div className="text-sm text-gray-500 mt-1 truncate max-w-md">
                      {ressource.description}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      ressource.type === 'video'
                        ? 'bg-red-100 text-red-800'
                        : ressource.type === 'audio'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {ressource.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{ressource.auteur || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {ressource.dateCreation
                    ? new Date(ressource.dateCreation).toLocaleDateString('fr-FR')
                    : '-'}
                </td>
                <td className="px-6 py-4">
                  {ressource.url ? (
                    <a
                      href={ressource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:underline text-sm truncate max-w-xs block"
                    >
                      {ressource.url}
                    </a>
                  ) : (
                    <span className="text-gray-400 text-sm">-</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => handleEdit(ressource)}
                    className="text-primary-600 hover:text-primary-900 mr-4"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(ressource.id)}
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
              {editingRessource ? 'Modifier la ressource' : 'Nouvelle ressource'}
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
                  <label className="block text-sm font-medium text-gray-700">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  >
                    <option value="document">Document</option>
                    <option value="video">Vidéo</option>
                    <option value="audio">Audio</option>
                    <option value="lien">Lien</option>
                    <option value="autre">Autre</option>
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
              <div>
                <label className="block text-sm font-medium text-gray-700">URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://..."
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Auteur</label>
                <input
                  type="text"
                  value={formData.auteur}
                  onChange={(e) => setFormData({ ...formData, auteur: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingRessource(null)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {editingRessource ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Ressources

