import Link from "next/link"

export function HeroSection() {
  return (
    <section id="overview" className="min-h-screen flex flex-col justify-center px-6 lg:px-16 pt-20 lg:pt-0">
      <div className="max-w-4xl">
        <p className="text-muted-foreground text-sm tracking-widest uppercase mb-6">Meet Vertex Protocol</p>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground leading-[1.1] mb-8">
          Build Without
          <br />
          <span className="italic">Limitation</span>
        </h1>

        <p className="text-muted-foreground text-lg md:text-xl max-w-xl leading-relaxed mb-12">
          From pioneering consensus mechanisms to enabling true decentralization, we&apos;re on a mission to make blockchain
          technology accessible, fast, and open for everyone.
        </p>

        <div className="flex flex-col sm:flex-row items-start gap-4">
          <Link
            href="#features"
            className="text-primary hover:text-primary/80 transition-colors underline underline-offset-4"
          >
            Read our story
          </Link>
          <span className="hidden sm:inline text-muted-foreground">·</span>
          <Link href="#" className="text-primary hover:text-primary/80 transition-colors underline underline-offset-4">
            View documentation
          </Link>
        </div>
      </div>

      <div className="absolute bottom-12 left-6 lg:left-auto lg:right-16 text-muted-foreground text-sm tracking-widest uppercase">
        Scroll to explore
      </div>
    </section>
  )
}
