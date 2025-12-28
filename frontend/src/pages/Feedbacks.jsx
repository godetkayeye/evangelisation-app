import React, { useEffect, useState } from 'react'
import { feedbacksApi } from '../services/api'
import { Plus, Edit, Trash2, Search, MessageSquare } from 'lucide-react'

const Feedbacks = () => {
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingFeedback, setEditingFeedback] = useState(null)
  const [formData, setFormData] = useState({
    titre: '',
    commentaire: '',
    note: 5,
    type: 'satisfaction',
    dateFeedback: '',
    auteur: '',
  })

  useEffect(() => {
    loadFeedbacks()
  }, [])

  const loadFeedbacks = async () => {
    try {
      const response = await feedbacksApi.getAll()
      const data = Array.isArray(response.data) ? response.data : []
      setFeedbacks(data)
    } catch (error) {
      console.error('Erreur:', error)
      setFeedbacks([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingFeedback) {
        await feedbacksApi.update(editingFeedback.id, formData)
      } else {
        await feedbacksApi.create(formData)
      }
      setShowModal(false)
      setEditingFeedback(null)
      setFormData({
        titre: '',
        commentaire: '',
        note: 5,
        type: 'satisfaction',
        dateFeedback: '',
        auteur: '',
      })
      loadFeedbacks()
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const handleEdit = (feedback) => {
    setEditingFeedback(feedback)
    setFormData({
      titre: feedback.titre,
      commentaire: feedback.commentaire || '',
      note: feedback.note || 5,
      type: feedback.type || 'satisfaction',
      dateFeedback: feedback.dateFeedback ? feedback.dateFeedback.split('T')[0] : '',
      auteur: feedback.auteur || '',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce feedback ?')) {
      try {
        await feedbacksApi.delete(id)
        loadFeedbacks()
      } catch (error) {
        console.error('Erreur:', error)
      }
    }
  }

  const filteredFeedbacks = Array.isArray(feedbacks) ? feedbacks.filter(
    (f) =>
      f?.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (f?.auteur && f.auteur.toLowerCase().includes(searchTerm.toLowerCase()))
  ) : []

  if (loading) {
    return <div className="text-center py-8">Chargement...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Feedbacks</h1>
          <p className="text-gray-600 mt-2">Gestion des retours et témoignages</p>
        </div>
        <button
          onClick={() => {
            setEditingFeedback(null)
            setFormData({
              titre: '',
              commentaire: '',
              note: 5,
              type: 'satisfaction',
              dateFeedback: '',
              auteur: '',
            })
            setShowModal(true)
          }}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouveau Feedback
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher un feedback..."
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Auteur</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Note</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredFeedbacks.map((feedback) => (
              <tr key={feedback.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{feedback.titre}</div>
                  {feedback.commentaire && (
                    <div className="text-sm text-gray-500 mt-1 truncate max-w-md">
                      {feedback.commentaire}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{feedback.auteur || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      feedback.type === 'temoignage'
                        ? 'bg-purple-100 text-purple-800'
                        : feedback.type === 'suggestion'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {feedback.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">{feedback.note || 0}/5</span>
                    <div className="ml-2 flex">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={i < (feedback.note || 0) ? 'text-yellow-400' : 'text-gray-300'}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {feedback.dateFeedback
                    ? new Date(feedback.dateFeedback).toLocaleDateString('fr-FR')
                    : '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => handleEdit(feedback)}
                    className="text-primary-600 hover:text-primary-900 mr-4"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(feedback.id)}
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
              {editingFeedback ? 'Modifier le feedback' : 'Nouveau feedback'}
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
                <label className="block text-sm font-medium text-gray-700">Commentaire</label>
                <textarea
                  value={formData.commentaire}
                  onChange={(e) => setFormData({ ...formData, commentaire: e.target.value })}
                  rows="4"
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
                    <option value="satisfaction">Satisfaction</option>
                    <option value="temoignage">Témoignage</option>
                    <option value="suggestion">Suggestion</option>
                    <option value="reclamation">Réclamation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Note (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: parseInt(e.target.value) || 5 })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Auteur</label>
                  <input
                    type="text"
                    value={formData.auteur}
                    onChange={(e) => setFormData({ ...formData, auteur: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date</label>
                  <input
                    type="date"
                    value={formData.dateFeedback}
                    onChange={(e) => setFormData({ ...formData, dateFeedback: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingFeedback(null)
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {editingFeedback ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Feedbacks

