const allocation = [
  { label: "Community & Ecosystem", percentage: 40, color: "bg-primary" },
  { label: "Team & Advisors", percentage: 20, color: "bg-accent" },
  { label: "Foundation Reserve", percentage: 15, color: "bg-muted-foreground" },
  { label: "Public Sale", percentage: 15, color: "bg-foreground" },
  { label: "Liquidity", percentage: 10, color: "bg-border" },
]

const colors = ["#00A896", "#C87F56", "#737373", "#FAFAFA", "#262626"]

export function TokenDistribution() {
  return (
    <section id="token" className="py-24 lg:py-32 px-6 lg:px-16">
      <div className="max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="text-accent text-sm tracking-widest uppercase mb-4">Tokenomics</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-8">
              $VTX <span className="italic">Distribution</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-12">
              A fair and transparent allocation designed for long-term sustainability. Community-first approach with
              vesting schedules ensuring aligned incentives.
            </p>

            <div className="space-y-4">
              {allocation.map((item) => (
                <div key={item.label} className="flex items-center justify-between py-4 border-b border-border">
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-sm ${item.color}`} />
                    <span className="text-foreground">{item.label}</span>
                  </div>
                  <span className="font-mono text-foreground">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative w-80 h-80">
              {/* Circular visualization */}
              <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                {
                  allocation.reduce(
                    (acc, item, index) => {
                      const startAngle = acc.offset
                      const endAngle = startAngle + (item.percentage / 100) * 360
                      const largeArc = item.percentage > 50 ? 1 : 0
                      const startX = 100 + 80 * Math.cos((startAngle * Math.PI) / 180)
                      const startY = 100 + 80 * Math.sin((startAngle * Math.PI) / 180)
                      const endX = 100 + 80 * Math.cos((endAngle * Math.PI) / 180)
                      const endY = 100 + 80 * Math.sin((endAngle * Math.PI) / 180)

                      acc.elements.push(
                        <path
                          key={index}
                          d={`M 100 100 L ${startX} ${startY} A 80 80 0 ${largeArc} 1 ${endX} ${endY} Z`}
                          fill={colors[index]}
                          className="hover:opacity-80 transition-opacity"
                          stroke="#0f0f0f"
                          strokeWidth="2"
                        />,
                      )
                      acc.offset = endAngle
                      return acc
                    },
                    { elements: [] as JSX.Element[], offset: 0 },
                  ).elements
                }
                <circle cx="100" cy="100" r="50" fill="#0f0f0f" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-semibold text-foreground">1B</div>
                  <div className="text-sm text-muted-foreground mt-1">Total Supply</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
