import { Briefcase } from 'lucide-react'

export default function JobsPage() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-2">
        <Briefcase size={20} className="text-primary" />
        <h1 className="font-display text-2xl font-bold">Job Applications</h1>
      </div>
      <p className="text-muted-foreground text-sm">Kanban board coming soon.</p>
    </div>
  )
}