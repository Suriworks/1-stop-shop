'use client'

import { useState, useEffect } from 'react'
import { getAnalytics } from '@/lib/analytics'
import { BarChart3, Users, Clock, Download, Trash2 } from 'lucide-react'
import type { AnalyticsData, VisitorSession } from '@/lib/analytics'

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const tracker = getAnalytics()
    if (tracker) {
      const data = tracker.getAnalyticsData()
      setAnalytics(data)
    }
    setLoading(false)
  }, [])

  const refreshData = () => {
    const tracker = getAnalytics()
    if (tracker) {
      const data = tracker.getAnalyticsData()
      setAnalytics(data)
    }
  }

  const clearData = () => {
    if (confirm('Are you sure you want to clear all analytics data? This cannot be undone.')) {
      const tracker = getAnalytics()
      if (tracker) {
        tracker.clearAnalytics()
        setAnalytics({
          totalVisitors: 0,
          sessions: [],
          averageDuration: 0,
        })
      }
    }
  }

  const exportData = () => {
    if (!analytics) return

    const dataStr = JSON.stringify(analytics, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `analytics-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const formatDuration = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    if (minutes < 60) return `${minutes}m ${remainingSeconds}s`
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    return `${hours}h ${remainingMinutes}m ${remainingSeconds}s`
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-tropical-cream flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="mx-auto mb-4 text-tropical-coral animate-pulse" size={48} />
          <p className="text-tropical-charcoal">Loading analytics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-tropical-cream py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-tropical-charcoal mb-2">
            Website Analytics
          </h1>
          <p className="text-tropical-charcoal/70">
            Track visitor count and session duration
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-cozy p-6 shadow-cozy">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-tropical-charcoal">Total Visitors</h3>
              <Users className="text-tropical-coral" size={24} />
            </div>
            <p className="text-3xl font-bold text-tropical-charcoal">
              {analytics?.totalVisitors || 0}
            </p>
            <p className="text-sm text-tropical-charcoal/70 mt-2">
              Unique sessions tracked
            </p>
          </div>

          <div className="bg-white rounded-cozy p-6 shadow-cozy">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-tropical-charcoal">Average Duration</h3>
              <Clock className="text-tropical-teal" size={24} />
            </div>
            <p className="text-3xl font-bold text-tropical-charcoal">
              {analytics?.averageDuration ? formatDuration(analytics.averageDuration) : '0s'}
            </p>
            <p className="text-sm text-tropical-charcoal/70 mt-2">
              Per session
            </p>
          </div>

          <div className="bg-white rounded-cozy p-6 shadow-cozy">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-tropical-charcoal">Total Sessions</h3>
              <BarChart3 className="text-tropical-orange" size={24} />
            </div>
            <p className="text-3xl font-bold text-tropical-charcoal">
              {analytics?.sessions.length || 0}
            </p>
            <p className="text-sm text-tropical-charcoal/70 mt-2">
              Last 100 sessions
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={refreshData}
            className="px-4 py-2 bg-tropical-teal text-white rounded-cozy hover:shadow-cozy transition-all"
          >
            Refresh Data
          </button>
          <button
            onClick={exportData}
            className="px-4 py-2 bg-tropical-coral text-white rounded-cozy hover:shadow-cozy transition-all flex items-center space-x-2"
          >
            <Download size={18} />
            <span>Export Data</span>
          </button>
          <button
            onClick={clearData}
            className="px-4 py-2 bg-red-500 text-white rounded-cozy hover:shadow-cozy transition-all flex items-center space-x-2"
          >
            <Trash2 size={18} />
            <span>Clear Data</span>
          </button>
        </div>

        {/* Sessions Table */}
        <div className="bg-white rounded-cozy shadow-cozy overflow-hidden">
          <div className="p-6 border-b border-tropical-beige">
            <h2 className="text-2xl font-heading font-bold text-tropical-charcoal">
              Recent Sessions
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-tropical-beige/30">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-tropical-charcoal uppercase tracking-wider">
                    Session ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-tropical-charcoal uppercase tracking-wider">
                    Page
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-tropical-charcoal uppercase tracking-wider">
                    Start Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-tropical-charcoal uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-tropical-charcoal uppercase tracking-wider">
                    Referrer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tropical-beige">
                {analytics?.sessions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-tropical-charcoal/70">
                      No sessions tracked yet. Analytics will appear as visitors browse your site.
                    </td>
                  </tr>
                ) : (
                  analytics?.sessions
                    .slice()
                    .reverse()
                    .map((session: VisitorSession, index: number) => (
                      <tr key={session.sessionId} className="hover:bg-tropical-beige/10">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-tropical-charcoal">
                          {session.sessionId.substring(0, 20)}...
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-tropical-charcoal">
                          {session.page}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-tropical-charcoal">
                          {formatDate(session.startTime)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-tropical-charcoal">
                          {session.duration
                            ? formatDuration(Math.round(session.duration / 1000))
                            : 'In progress...'}
                        </td>
                        <td className="px-6 py-4 text-sm text-tropical-charcoal/70">
                          {session.referrer === 'direct' ? (
                            <span className="text-tropical-charcoal/50">Direct</span>
                          ) : (
                            <a
                              href={session.referrer}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-tropical-coral hover:underline truncate block max-w-xs"
                            >
                              {session.referrer}
                            </a>
                          )}
                        </td>
                      </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
