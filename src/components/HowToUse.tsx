import { Badge } from '@/components/ui/badge'
import { UserPlus, AtSign, Sparkles } from 'lucide-react'

const steps = [
  {
    number: 1,
    icon: UserPlus,
    title: 'Add bot to Telegram',
    description:
      'Search for any NanoClaw bot in Telegram and add it to your chat or group.',
  },
  {
    number: 2,
    icon: AtSign,
    title: 'Tag the bot',
    description:
      'Mention the bot with @ followed by your request. It works in DMs and group chats.',
  },
  {
    number: 3,
    icon: Sparkles,
    title: 'Get results',
    description:
      'The bot responds instantly with AI-powered answers, actions, and insights.',
  },
]

export function HowToUse() {
  return (
    <section className="relative px-6 py-24" id="how-to-use">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            Getting started takes less than a minute. No setup, no APIs, no
            configuration — just chat.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col items-center gap-4 rounded-2xl bg-white/5 p-8 text-center backdrop-blur-sm ring-1 ring-white/10"
            >
              <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                Step {step.number}
              </Badge>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                <step.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
