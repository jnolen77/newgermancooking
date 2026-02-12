import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    name: "Main Courses",
    germanName: "Hauptgerichte",
    count: 42,
    image: "/images/cat-mains.jpg",
  },
  {
    name: "Bread & Baked Goods",
    germanName: "Brot & Gebackenes",
    count: 28,
    image: "/images/cat-bread.jpg",
  },
  {
    name: "Soups & Stews",
    germanName: "Suppen & Eintopfe",
    count: 19,
    image: "/images/cat-soups.jpg",
  },
  {
    name: "Desserts",
    germanName: "Nachspeisen",
    count: 35,
    image: "/images/cat-desserts.jpg",
  },
]

export function Categories() {
  return (
    <section id="categories" className="bg-foreground py-24">
      <div className="mx-auto max-w-6xl px-4">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">
            Get Inspired
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-card md:text-5xl">
            Categories
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-card/60">
            Browse our collection of authentic German recipes, organized by
            course and tradition.
          </p>
        </div>

        {/* Category grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#"
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
              <div className="relative z-10 p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent/80">
                  {cat.germanName}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-card">
                  {cat.name}
                </h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-card/70">
                    {cat.count} Recipes
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-card/10 text-card transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
