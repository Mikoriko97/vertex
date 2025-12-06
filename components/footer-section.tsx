import Link from "next/link"
import { Github, Twitter, MessageCircle } from "lucide-react"

const links = {
  Protocol: ["Documentation", "Whitepaper", "GitHub", "Bug Bounty"],
  Ecosystem: ["Explorer", "Bridge", "Grants", "Validators"],
  Community: ["Discord", "Twitter", "Telegram", "Forum"],
  Company: ["About", "Careers", "Blog", "Press"],
}

export function FooterSection() {
  return (
    <footer className="py-20 px-6 lg:px-16">
      <div className="max-w-6xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">V</span>
              </div>
              <span className="font-semibold text-xl text-foreground">Vertex</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs">
              Building the future of decentralized infrastructure. Fast, secure, and truly scalable.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={18} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-medium text-foreground mb-4 text-sm">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">© 2025 Vertex Protocol. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground text-xs transition-colors">
              Privacy
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-xs transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
