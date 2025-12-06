import { Zap, Shield, Globe, Code, Lock, Layers } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Performance",
    description:
      "Process 100,000+ transactions per second with sub-second finality. Built for the demands of tomorrow.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Battle-tested by leading security firms with an active $10M bug bounty program.",
  },
  {
    icon: Globe,
    title: "True Decentralization",
    description: "15,000+ validator nodes across 100 countries ensuring maximum network resilience.",
  },
  {
    icon: Code,
    title: "Developer First",
    description: "Full EVM compatibility. Deploy Solidity contracts instantly with comprehensive tooling.",
  },
  {
    icon: Lock,
    title: "Privacy Native",
    description: "Zero-knowledge proofs built into the core. Optional privacy for every transaction.",
  },
  {
    icon: Layers,
    title: "Infinite Scale",
    description: "Dynamic sharding enables horizontal scaling without compromising security.",
  },
]

export function FeaturesGrid() {
  return (
    <section id="features" className="py-24 lg:py-32 px-6 lg:px-16">
      <div className="max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <p className="text-accent text-sm tracking-widest uppercase mb-4">Features</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
              Faster iteration.
              <br />
              <span className="italic">More innovation.</span>
            </h2>
          </div>
          <div className="lg:pt-12">
            <p className="text-muted-foreground text-lg leading-relaxed">
              The platform for rapid progress. Let your team focus on shipping features instead of managing
              infrastructure with automated consensus, built-in security, and integrated tooling.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {features.map((feature) => (
            <div key={feature.title} className="bg-background p-8 lg:p-10 group hover:bg-card transition-colors">
              <feature.icon className="h-6 w-6 text-primary mb-6" strokeWidth={1.5} />
              <h3 className="text-lg font-medium text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
