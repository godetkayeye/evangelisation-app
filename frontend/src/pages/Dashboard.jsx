import React, { useEffect, useState } from 'react'
import { kpiApi } from '../services/api'
import { Users, Calendar, DollarSign, TrendingUp, Activity, MessageSquare } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const Dashboard = () => {
  const [kpi, setKpi] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadKpi()
  }, [])

  const loadKpi = async () => {
    try {
      setError(null)
      const response = await kpiApi.getDashboard()
      setKpi(response.data)
    } catch (error) {
      console.error('Erreur lors du chargement des KPI:', error)
      setError('Impossible de charger les données. Vérifiez que le serveur backend est démarré.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
        <button
          onClick={loadKpi}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          Réessayer
        </button>
      </div>
    )
  }

  if (!kpi) {
    return <div className="text-center text-gray-500">Aucune donnée disponible</div>
  }

  const statCards = [
    {
      title: 'Nouveaux Membres (30j)',
      value: kpi.membres?.nouveauxMembres ?? 0,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Taux de Fidélisation',
      value: `${kpi.membres?.tauxFidelisation ?? 0}%`,
      icon: TrendingUp,
      color: 'bg-green-500',
    },
    {
      title: 'Événements à Venir',
      value: kpi.evenements?.aVenir ?? 0,
      icon: Calendar,
      color: 'bg-purple-500',
    },
    {
      title: 'Budget Total',
      value: `${(kpi.budget?.totalBudgetPrevu ?? 0).toLocaleString()} €`,
      icon: DollarSign,
      color: 'bg-yellow-500',
    },
    {
      title: 'Taux de Réponse',
      value: `${kpi.engagement?.tauxReponseMoyen ?? 0}%`,
      icon: Activity,
      color: 'bg-indigo-500',
    },
    {
      title: 'Satisfaction Moyenne',
      value: `${kpi.satisfaction?.noteMoyenne ?? 0}/5`,
      icon: MessageSquare,
      color: 'bg-pink-500',
    },
  ]

  const budgetData = [
    { name: 'Budget Prévu', value: kpi.budget?.totalBudgetPrevu ?? 0 },
    { name: 'Dépenses Réelles', value: kpi.budget?.totalDepensesReelles ?? 0 },
  ]

  const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Vue d'ensemble du département d'évangélisation</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Chart */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Budget vs Dépenses</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={budgetData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `${value.toLocaleString()} €`} />
              <Legend />
              <Bar dataKey="value" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 text-sm text-gray-600">
            <p>Écart: {((kpi.budget?.totalBudgetPrevu ?? 0) - (kpi.budget?.totalDepensesReelles ?? 0)).toLocaleString()} €</p>
          </div>
        </div>

        {/* Membres Stats */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Statistiques Membres</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Membres</span>
              <span className="text-2xl font-bold">{kpi.membres?.totalMembres ?? 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Membres Actifs</span>
              <span className="text-2xl font-bold text-green-600">{kpi.membres?.membresActifs ?? 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Taux de Fidélisation</span>
              <span className="text-2xl font-bold text-blue-600">{kpi.membres?.tauxFidelisation ?? 0}%</span>
            </div>
          </div>
        </div>

        {/* Événements */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Événements</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: 'À Venir', value: kpi.evenements?.aVenir ?? 0 },
                  { name: 'Passés', value: kpi.evenements?.passes ?? 0 },
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {[kpi.evenements?.aVenir ?? 0, kpi.evenements?.passes ?? 0].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Engagement */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Engagement</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Taux de Réponse Moyen</span>
                <span className="font-bold">{kpi.engagement?.tauxReponseMoyen ?? 0}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-primary-600 h-4 rounded-full"
                  style={{ width: `${kpi.engagement?.tauxReponseMoyen ?? 0}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Satisfaction Moyenne</span>
                <span className="font-bold">{kpi.satisfaction?.noteMoyenne ?? 0}/5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-green-500 h-4 rounded-full"
                  style={{ width: `${((kpi.satisfaction?.noteMoyenne ?? 0) / 5) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

