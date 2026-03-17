import { Button } from '@/components/ui/button'
import { Bot, ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="absolute -right-40 top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
      </div>

      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-8">
        {/* Icon */}
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 shadow-lg shadow-purple-500/25">
          <Bot className="h-8 w-8 text-white" />
        </div>

        {/* Title */}
        <h1 className="bg-gradient-to-r from-purple-400 via-violet-300 to-blue-400 bg-clip-text text-6xl font-bold tracking-tight text-transparent sm:text-7xl">
          NanoClaw Bots
        </h1>

        {/* Subtitle */}
        <p className="max-w-xl text-lg text-muted-foreground">
          AI-powered Telegram bots that supercharge your chats. From personal
          assistants to research agents — deploy intelligent bots in seconds.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 text-white hover:from-purple-500 hover:to-blue-500"
          >
            Get Started
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" className="px-6">
            View Bots
          </Button>
        </div>
      </div>
    </section>
  )
}
