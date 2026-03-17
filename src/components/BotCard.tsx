import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Bot,
  Clock,
  Search,
  Code,
  Newspaper,
  type LucideIcon,
} from 'lucide-react'
import type { Bot as BotType } from '@/data/bots'

const iconMap: Record<string, LucideIcon> = {
  Bot,
  Clock,
  Search,
  Code,
  Newspaper,
}

export function BotCard({ bot }: { bot: BotType }) {
  const Icon = iconMap[bot.icon] ?? Bot

  return (
    <Card className="group relative border-0 bg-white/5 ring-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:ring-purple-500/30 hover:shadow-lg hover:shadow-purple-500/10">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-purple-400 transition-colors group-hover:from-purple-500/30 group-hover:to-blue-500/30">
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <CardTitle className="text-foreground">{bot.name}</CardTitle>
            <CardDescription className="truncate">
              {bot.tagline}
            </CardDescription>
          </div>
        </div>
        <Badge
          variant="secondary"
          className="mt-2 w-fit bg-purple-500/10 text-purple-300"
        >
          {bot.category}
        </Badge>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {bot.description}
        </p>
        <ul className="flex flex-col gap-1.5">
          {bot.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <span className="h-1 w-1 shrink-0 rounded-full bg-purple-400" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
