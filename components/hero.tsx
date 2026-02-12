import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero-schnitzel.jpg"
        alt="Beautifully plated Wiener Schnitzel with potato salad"
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-6xl items-center px-4">
        <div className="max-w-xl pt-20">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-accent">
            Welcome to
          </p>
          <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-card md:text-7xl">
            New German
            <br />
            <span className="text-accent">Cooking.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-card/80">
            Discover the bold, comforting flavors of Germany — reimagined for
            the modern kitchen. From crispy Schnitzel to hearty Sauerbraten,
            every recipe tells a story.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#recipes"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90"
            >
              Explore Recipes
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border-2 border-card/30 px-8 py-4 text-sm font-bold text-card transition-all hover:border-card/60 hover:bg-card/10"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-card/60">
            Scroll
          </span>
          <div className="h-12 w-px animate-pulse bg-card/40" />
        </div>
      </div>
    </section>
  )
}
