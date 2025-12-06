const backers = ["Sequoia Capital", "a16z Crypto", "Paradigm", "Coinbase Ventures", "Binance Labs", "Polychain Capital"]

export function BackersSection() {
  return (
    <section className="py-16 border-y border-border">
      <div className="px-6 lg:px-16 max-w-6xl">
        <p className="text-muted-foreground text-sm text-center mb-12 tracking-wider uppercase">
          Backed by industry leaders
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {backers.map((backer) => (
            <div
              key={backer}
              className="flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-default"
            >
              <span className="text-sm font-medium tracking-wide text-center">{backer}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
