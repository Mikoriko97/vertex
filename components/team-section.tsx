import Image from "next/image"

const team = [
  {
    name: "Alexandra Chen",
    role: "CEO & Co-founder",
    background: "Ex-Google, Stanford PhD",
  },
  {
    name: "Marcus Williams",
    role: "CTO & Co-founder",
    background: "Ethereum Foundation",
  },
  {
    name: "Sarah Petrov",
    role: "Head of Research",
    background: "MIT Cryptography",
  },
  {
    name: "David Kim",
    role: "Head of Engineering",
    background: "Ex-Meta Infrastructure",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 lg:py-32 px-6 lg:px-16">
      <div className="max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <p className="text-accent text-sm tracking-widest uppercase mb-4">Team</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Meet the <span className="italic">builders</span>
            </h2>
          </div>
          <div className="lg:pt-12">
            <p className="text-muted-foreground text-lg leading-relaxed">
              World-class engineers and researchers from leading technology companies united by a vision of truly
              decentralized infrastructure.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {team.map((member) => (
            <div key={member.name} className="bg-background p-8 group">
              <div className="w-20 h-20 rounded bg-muted mb-6 overflow-hidden relative">
                <Image
                  src="/professional-portrait.png"
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all"
                />
              </div>
              <h3 className="font-medium text-foreground mb-1">{member.name}</h3>
              <p className="text-primary text-sm mb-2">{member.role}</p>
              <p className="text-muted-foreground text-xs">{member.background}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
