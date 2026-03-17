import { bots } from '@/data/bots'
import { BotCard } from './BotCard'

export function BotsGrid() {
  return (
    <section className="relative px-6 py-24" id="bots">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl">
            Meet the Bots
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            Five specialized AI agents, each designed to handle a different
            aspect of your digital life — all inside Telegram.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bots.map((bot) => (
            <BotCard key={bot.name} bot={bot} />
          ))}
        </div>
      </div>
    </section>
  )
}
