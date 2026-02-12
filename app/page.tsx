import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { FeaturedRecipes } from "@/components/featured-recipes"
import { RecipeHighlight } from "@/components/recipe-highlight"
import { Categories } from "@/components/categories"
import { About } from "@/components/about"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

function RecipesSkeleton() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12">
          <div className="h-4 w-40 animate-pulse rounded bg-muted" />
          <div className="mt-3 h-10 w-72 animate-pulse rounded bg-muted" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl bg-card shadow-sm">
              <div className="aspect-[4/3] animate-pulse bg-muted" />
              <div className="p-5">
                <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
                <div className="mt-2 h-4 w-full animate-pulse rounded bg-muted" />
                <div className="mt-4 h-8 w-full animate-pulse rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Suspense fallback={<RecipesSkeleton />}>
        <FeaturedRecipes />
      </Suspense>
      <RecipeHighlight />
      <Categories />
      <About />
      <Newsletter />
      <Footer />
    </main>
  )
}
