import { Bot } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Bot className="h-4 w-4 text-purple-400" />
          <span className="text-sm font-medium">NanoClaw</span>
        </div>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} NanoClaw. AI-powered bots for
          Telegram.
        </p>
      </div>
    </footer>
  )
}
