import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="/images/about-kitchen.jpg"
                alt="Hands rolling dough in a warm kitchen"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-2xl bg-primary/10" />
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl bg-accent/20" />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">
              Our Story
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Cooking with
              <br />
              <span className="text-primary">Heart & Soul.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              New German Cooking was born from a simple belief: that the bold,
              comforting flavors of German cuisine deserve a modern stage. We
              grew up watching our Omas roll dough, stir simmering pots of
              Eintopf, and turn simple ingredients into extraordinary meals.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Today, we bring those traditions into the modern kitchen —
              honoring the classics while embracing new techniques and
              ingredients. Every recipe is tested, tasted, and loved before it
              reaches your screen.
            </p>

            {/* Stats */}
            <div className="mt-10 flex gap-10">
              <div>
                <p className="font-display text-3xl font-bold text-foreground">
                  120+
                </p>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">
                  Recipes
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-foreground">
                  50K+
                </p>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">
                  Readers
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-foreground">
                  5
                </p>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">
                  Years
                </p>
              </div>
            </div>

            <a
              href="#"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-bold text-card transition-all hover:bg-foreground/90"
            >
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
