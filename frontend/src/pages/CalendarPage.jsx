import { Calendar } from 'lucide-react'

export default function CalendarPage() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-2">
        <Calendar size={20} className="text-primary" />
        <h1 className="font-display text-2xl font-bold">Calendar</h1>
      </div>
      <p className="text-muted-foreground text-sm">Calendar view coming soon.</p>
    </div>
  )
}