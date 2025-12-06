import { Check } from "lucide-react"

const technologies = [
  {
    number: "01",
    title: "Adaptive Proof of Stake",
    description:
      "Our novel consensus mechanism dynamically adjusts validator requirements based on network conditions, ensuring optimal security without sacrificing speed.",
    points: ["Energy efficient", "MEV resistant", "Slashing protection"],
  },
  {
    number: "02",
    title: "Zero-Knowledge Layer",
    description:
      "Native ZK-rollup support enabling private transactions, cross-chain bridges, and computational verification at scale.",
    points: ["Recursive proofs", "Private by default", "Instant verification"],
  },
  {
    number: "03",
    title: "Parallel Execution Engine",
    description:
      "Revolutionary transaction processing that identifies and executes non-conflicting operations simultaneously.",
    points: ["Multi-threaded EVM", "State sharding", "Optimistic execution"],
  },
]

export function TechStack() {
  return (
    <section id="technology" className="py-24 lg:py-32 border-y border-border">
      <div className="px-6 lg:px-16 max-w-6xl">
        <div className="mb-20">
          <p className="text-accent text-sm tracking-widest uppercase mb-4">Technology</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
            Cutting-edge <span className="italic">infrastructure</span>
          </h2>
        </div>

        <div className="space-y-0">
          {technologies.map((tech, index) => (
            <div
              key={tech.number}
              className={`grid lg:grid-cols-[120px_1fr_1fr] gap-8 lg:gap-16 py-12 ${index !== technologies.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="text-accent font-mono text-sm">{tech.number}</div>
              <div>
                <h3 className="text-2xl font-medium text-foreground mb-4">{tech.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{tech.description}</p>
              </div>
              <div className="space-y-3">
                {tech.points.map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-foreground text-sm">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
