"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, Star, ArrowRight, Users } from "lucide-react"
import type { NormalizedRecipe } from "@/lib/wordpress"
import { formatTime } from "@/lib/wordpress"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

function StarRating({ rating, count }: { rating: number; count: number }) {
  const numRating = Number(rating) || 0
  const numCount = Number(count) || 0
  if (numCount === 0) return null
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${
              i < Math.round(numRating)
                ? "fill-accent text-accent"
                : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-muted-foreground">
        ({numCount})
      </span>
    </div>
  )
}

function isExternal(url: string) {
  return url.startsWith("http://") || url.startsWith("https://")
}

function RecipeCard({ recipe }: { recipe: NormalizedRecipe }) {
  const totalTime = formatTime(recipe.totalTime)
  const imgIsExternal = isExternal(recipe.imageUrl)
  return (
    <Link href={`/recipes/${recipe.slug}`} className="group block h-full">
      <article className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-sm transition-all hover:shadow-xl">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={recipe.imageUrl}
            alt={recipe.title}
            fill
            sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 25vw"
            unoptimized={imgIsExternal}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
          {recipe.ratingCount > 0 && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">
              <Star className="h-3 w-3 fill-current" />
              {Number(recipe.rating).toFixed(1)}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-base font-bold leading-snug tracking-tight text-card-foreground line-clamp-2">
            {recipe.title}
          </h3>
          {recipe.summary && (
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {recipe.summary}
            </p>
          )}
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
            <div className="flex items-center gap-3">
              {totalTime && (
                <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {totalTime}
                </span>
              )}
              {recipe.servings && (
                <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  {recipe.servings}
                </span>
              )}
            </div>
            <StarRating rating={recipe.rating} count={recipe.ratingCount} />
          </div>
        </div>
        {/* Hover arrow indicator */}
        <span className="absolute bottom-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary opacity-0 transition-all group-hover:opacity-100 group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowRight className="h-4 w-4" />
        </span>
      </article>
    </Link>
  )
}

export function RecipeCarousel({ recipes }: { recipes: NormalizedRecipe[] }) {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-4">
        {recipes.map((recipe) => (
          <CarouselItem
            key={recipe.slug}
            className="pl-4 basis-[85%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
          >
            <RecipeCard recipe={recipe} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-2 h-10 w-10 border-border bg-card/90 text-foreground backdrop-blur-sm hover:bg-card" />
      <CarouselNext className="right-2 h-10 w-10 border-border bg-card/90 text-foreground backdrop-blur-sm hover:bg-card" />
    </Carousel>
  )
}
