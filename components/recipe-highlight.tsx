import Image from "next/image"
import { ArrowRight, Clock, Users } from "lucide-react"

export function RecipeHighlight() {
  return (
    <section id="highlight" className="bg-secondary py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">
              Recipe of the Week
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              German Potato Pancakes
            </h2>
            <p className="mt-1 text-lg font-semibold text-primary">
              Kartoffelpuffer
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Nothing says home cooking quite like a stack of golden
              Kartoffelpuffer, crispy on the outside and tender within. Served
              with applesauce on the side, they are the ultimate comfort food —
              and deceptively simple to make.
            </p>
            <div className="mt-6 flex items-center gap-6">
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Clock className="h-4 w-4 text-primary" />
                30 Minutes
              </span>
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Users className="h-4 w-4 text-primary" />
                4 Servings
              </span>
            </div>
            <a
              href="#"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90"
            >
              View Recipe
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-square overflow-hidden rounded-3xl">
              <Image
                src="/images/recipe-kartoffelpuffer.jpg"
                alt="Golden crispy Kartoffelpuffer with applesauce"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
