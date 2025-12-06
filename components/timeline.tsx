const phases = [
  {
    quarter: "Q1 2024",
    title: "Genesis",
    status: "complete",
    items: ["Whitepaper publication", "Core team formation", "Seed funding secured", "Protocol architecture"],
  },
  {
    quarter: "Q2 2024",
    title: "Foundation",
    status: "complete",
    items: ["Testnet alpha launch", "Smart contract SDK", "Security audits", "Developer documentation"],
  },
  {
    quarter: "Q3 2024",
    title: "Expansion",
    status: "active",
    items: ["Mainnet beta release", "Token generation event", "Initial DEX offering", "Ecosystem grants program"],
  },
  {
    quarter: "Q4 2024",
    title: "Scale",
    status: "upcoming",
    items: ["Full mainnet launch", "CEX listings", "DeFi protocol integrations", "Cross-chain bridges"],
  },
]

export function Timeline() {
  return (
    <section id="roadmap" className="py-24 lg:py-32 border-y border-border">
      <div className="px-6 lg:px-16 max-w-6xl">
        <div className="mb-20">
          <p className="text-accent text-sm tracking-widest uppercase mb-4">Roadmap</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
            The path <span className="italic">forward</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {phases.map((phase) => (
            <div key={phase.quarter} className="relative">
              <div
                className={`
                inline-block px-3 py-1 text-xs font-mono tracking-wider mb-4
                ${
                  phase.status === "complete"
                    ? "bg-primary/20 text-primary"
                    : phase.status === "active"
                      ? "bg-accent/20 text-accent"
                      : "bg-muted text-muted-foreground"
                }
              `}
              >
                {phase.quarter}
              </div>

              <h3 className="text-xl font-medium text-foreground mb-6">{phase.title}</h3>

              <ul className="space-y-3">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span
                      className={`
                      mt-2 h-1.5 w-1.5 rounded-full flex-shrink-0
                      ${phase.status === "complete" ? "bg-primary" : "bg-muted-foreground"}
                    `}
                    />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
