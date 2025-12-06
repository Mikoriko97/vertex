const stats = [
  { value: "100K+", label: "TPS capacity", company: "Benchmark" },
  { value: "0.2s", label: "finality time", company: "Average" },
  { value: "99.99%", label: "uptime", company: "Since launch" },
  { value: "$0.0001", label: "avg transaction", company: "Cost" },
]

export function StatsBar() {
  return (
    <section className="border-y border-border">
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`p-8 lg:p-12 ${index < stats.length - 1 ? "border-r border-border" : ""} ${index < 2 ? "border-b lg:border-b-0 border-border" : ""}`}
          >
            <div className="text-3xl md:text-4xl font-semibold text-foreground mb-2">{stat.value}</div>
            <div className="text-muted-foreground text-sm">{stat.label}</div>
            <div className="text-xs text-muted-foreground/60 mt-2 uppercase tracking-wider">{stat.company}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
