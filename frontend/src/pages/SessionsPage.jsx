import { Timer } from 'lucide-react'

export default function SessionsPage() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-2">
        <Timer size={20} className="text-primary" />
        <h1 className="font-display text-2xl font-bold">Sessions</h1>
      </div>
      <p className="text-muted-foreground text-sm">Session tracker coming soon.</p>
    </div>
  )
}