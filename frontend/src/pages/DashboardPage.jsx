import { useQuery } from '@tanstack/react-query'
import { Timer, Briefcase, Bell, TrendingUp, Plus, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sessionsApi, jobsApi, remindersApi } from '@/api'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function StatCard({ icon: Icon, label, value, sub, color = 'text-primary' }) {
  return (
    <Card className="p-5 flex items-start gap-4">
      <div className={`mt-0.5 p-2 rounded-lg bg-primary/10 ${color}`}>
        <Icon size={18} strokeWidth={1.75} />
      </div>
      <div>
        <p className="text-2xl font-display font-bold">{value}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
        {sub && <p className="text-xs text-muted-foreground/70 mt-1">{sub}</p>}
      </div>
    </Card>
  )
}

function formatDuration(minutes) {
  if (!minutes) return '—'
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h > 0 ? `${h}h ${m}m` : `${m}m`
}

function formatDate(dt) {
  return new Date(dt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const CATEGORY_COLORS = {
  studying: 'bg-blue-500/15 text-blue-400',
  coding: 'bg-violet-500/15 text-violet-400',
  job_applications: 'bg-amber-500/15 text-amber-400',
  learning: 'bg-emerald-500/15 text-emerald-400',
}

export default function DashboardPage() {
  const { user } = useAuth()

  const { data: sessions = [] } = useQuery({
    queryKey: ['sessions'],
    queryFn: sessionsApi.list,
  })

  const { data: jobs = [] } = useQuery({
    queryKey: ['jobs'],
    queryFn: () => jobsApi.list(),
  })

  const { data: reminders = [] } = useQuery({
    queryKey: ['reminders'],
    queryFn: remindersApi.list,
  })

  // Today's sessions
  const today = new Date().toDateString()
  const todaySessions = sessions.filter(
    (s) => new Date(s.start_time).toDateString() === today
  )
  const todayMinutes = todaySessions.reduce((acc, s) => acc + (s.duration_minutes || 0), 0)

  // Active jobs (not rejected/offered)
  const activeJobs = jobs.filter((j) => !['rejected', 'offer'].includes(j.status))

  // Upcoming reminders
  const upcoming = reminders.filter((r) => !r.is_sent)

  // Recent sessions (last 5)
  const recentSessions = sessions.slice(0, 5)

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-mono text-muted-foreground mb-1 uppercase tracking-widest">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <h1 className="font-display text-3xl font-bold">
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'},{' '}
          <span className="text-primary">{user?.email?.split('@')[0]}</span>
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <StatCard
          icon={Timer}
          label="Focus today"
          value={formatDuration(todayMinutes)}
          sub={`${todaySessions.length} session${todaySessions.length !== 1 ? 's' : ''}`}
        />
        <StatCard
          icon={TrendingUp}
          label="Total sessions"
          value={sessions.length}
          sub="all time"
        />
        <StatCard
          icon={Briefcase}
          label="Active applications"
          value={activeJobs.length}
          sub={`${jobs.length} total`}
        />
        <StatCard
          icon={Bell}
          label="Reminders"
          value={upcoming.length}
          sub="upcoming"
        />
      </div>

      {/* Recent Sessions */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-base">Recent Sessions</h2>
        <Link to="/sessions">
          <Button variant="ghost" size="sm" className="text-xs gap-1 text-muted-foreground">
            View all <ArrowRight size={13} />
          </Button>
        </Link>
      </div>

      {recentSessions.length === 0 ? (
        <Card className="p-8 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
            <Timer size={18} className="text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium">No sessions yet</p>
            <p className="text-xs text-muted-foreground mt-0.5">Log your first focus session to get started</p>
          </div>
          <Link to="/sessions">
            <Button size="sm" className="mt-1 gap-1.5">
              <Plus size={14} /> New Session
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="flex flex-col gap-2">
          {recentSessions.map((s) => (
            <Card key={s.id} className="px-4 py-3 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{s.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{formatDate(s.start_time)}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[s.category] || 'bg-secondary text-muted-foreground'}`}>
                {s.category}
              </span>
              <span className="font-mono text-xs text-muted-foreground shrink-0">
                {formatDuration(s.duration_minutes)}
              </span>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}