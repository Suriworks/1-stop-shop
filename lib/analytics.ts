// Analytics tracking for visitor count and duration

export interface VisitorSession {
  sessionId: string
  startTime: number
  endTime?: number
  duration?: number
  page: string
  userAgent: string
  referrer: string
}

export interface AnalyticsData {
  totalVisitors: number
  sessions: VisitorSession[]
  averageDuration: number
}

class AnalyticsTracker {
  private sessionId: string
  private startTime: number
  private isTracking: boolean = false

  constructor() {
    // Initialize with default values
    this.sessionId = ''
    this.startTime = 0
    
    if (typeof window === 'undefined') return
    
    // Generate or retrieve session ID
    this.sessionId = this.getOrCreateSessionId()
    this.startTime = Date.now()
    this.isTracking = true

    // Track page view
    this.trackPageView()

    // Track when user leaves
    this.setupUnloadTracking()
  }

  private getOrCreateSessionId(): string {
    const stored = sessionStorage.getItem('analytics_session_id')
    if (stored) return stored

    const newId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    sessionStorage.setItem('analytics_session_id', newId)
    return newId
  }

  private trackPageView(): void {
    if (typeof window === 'undefined' || !this.isTracking) return

    const session: VisitorSession = {
      sessionId: this.sessionId,
      startTime: this.startTime,
      page: window.location.pathname,
      userAgent: navigator.userAgent,
      referrer: document.referrer || 'direct',
    }

    // Store in localStorage for persistence
    this.saveSession(session)
  }

  private saveSession(session: VisitorSession): void {
    try {
      const existing = this.getStoredSessions()
      existing.push(session)
      
      // Keep only last 1000 sessions to avoid storage bloat
      const trimmed = existing.slice(-1000)
      localStorage.setItem('tropical_analytics', JSON.stringify(trimmed))
    } catch (error) {
      console.error('Failed to save analytics session:', error)
    }
  }

  public endSession(): void {
    if (!this.isTracking) return

    const endTime = Date.now()
    const duration = endTime - this.startTime

    try {
      const sessions = this.getStoredSessions()
      const currentSession = sessions.find(s => s.sessionId === this.sessionId && !s.endTime)
      
      if (currentSession) {
        currentSession.endTime = endTime
        currentSession.duration = duration
        
        const index = sessions.indexOf(currentSession)
        sessions[index] = currentSession
        
        // Keep only last 1000 sessions
        const trimmed = sessions.slice(-1000)
        localStorage.setItem('tropical_analytics', JSON.stringify(trimmed))
      }
    } catch (error) {
      console.error('Failed to end analytics session:', error)
    }

    this.isTracking = false
  }

  private setupUnloadTracking(): void {
    if (typeof window === 'undefined') return

    // Track when page is unloaded
    window.addEventListener('beforeunload', () => {
      this.endSession()
    })

    // Also track visibility changes (tab switch, minimize, etc.)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        // Page is hidden, but don't end session yet
        // We'll track duration when they come back or leave
      }
    })
  }

  public getStoredSessions(): VisitorSession[] {
    try {
      const stored = localStorage.getItem('tropical_analytics')
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error('Failed to get stored sessions:', error)
      return []
    }
  }

  public getAnalyticsData(): AnalyticsData {
    const sessions = this.getStoredSessions()
    const completedSessions = sessions.filter(s => s.duration !== undefined)
    
    const totalVisitors = new Set(sessions.map(s => s.sessionId)).size
    const averageDuration = completedSessions.length > 0
      ? completedSessions.reduce((sum, s) => sum + (s.duration || 0), 0) / completedSessions.length
      : 0

    return {
      totalVisitors,
      sessions: sessions.slice(-100), // Return last 100 sessions
      averageDuration: Math.round(averageDuration / 1000), // Convert to seconds
    }
  }

  public clearAnalytics(): void {
    try {
      localStorage.removeItem('tropical_analytics')
      sessionStorage.removeItem('analytics_session_id')
    } catch (error) {
      console.error('Failed to clear analytics:', error)
    }
  }
}

// Singleton instance
let trackerInstance: AnalyticsTracker | null = null

export function initAnalytics(): AnalyticsTracker {
  if (typeof window === 'undefined') {
    // Return a mock tracker for SSR
    return {} as AnalyticsTracker
  }

  if (!trackerInstance) {
    trackerInstance = new AnalyticsTracker()
  }
  return trackerInstance
}

export function getAnalytics(): AnalyticsTracker | null {
  return trackerInstance
}
