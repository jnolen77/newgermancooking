import { ArrowRight } from "lucide-react"
import { getPopularRecipes } from "@/lib/wordpress"
import { RecipeCarousel } from "@/components/recipe-carousel"

export async function FeaturedRecipes() {
  const recipes = await getPopularRecipes(8)
  console.log("[v0] FeaturedRecipes got", recipes.length, "recipes")

  return (
    <section id="recipes" className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section header */}
        <div className="mb-12 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">
              Fresh from the kitchen
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Popular Recipes
            </h2>
          </div>
          <a
            href="/recipes"
            className="group inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary/80"
          >
            View All Recipes
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Recipe carousel */}
        {recipes.length > 0 ? (
          <RecipeCarousel recipes={recipes} />
        ) : (
          <FallbackRecipes />
        )}
      </div>
    </section>
  )
}

function FallbackRecipes() {
  return (
    <div className="rounded-2xl border border-border bg-card p-12 text-center">
      <p className="font-display text-lg font-bold text-card-foreground">
        Recipes are loading...
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Check back soon for our latest German recipes.
      </p>
    </div>
  )
}
