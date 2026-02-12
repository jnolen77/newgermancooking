import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Users, Star } from "lucide-react";
import {
  fetchRecipeBySlug,
  fetchPostBySlug,
  formatTime,
} from "@/lib/wordpress";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await fetchRecipeBySlug(slug);
  if (recipe) {
    return {
      title: `${recipe.recipe.name} | New German Cooking`,
      description: recipe.recipe.summary?.replace(/<[^>]*>/g, "").slice(0, 160),
    };
  }
  const post = await fetchPostBySlug(slug);
  if (post) {
    return {
      title: `${post.title.rendered.replace(/<[^>]*>/g, "")} | New German Cooking`,
      description: post.excerpt.rendered.replace(/<[^>]*>/g, "").slice(0, 160),
    };
  }
  return { title: "Recipe Not Found | New German Cooking" };
}

export default async function RecipePage({ params }: PageProps) {
  const { slug } = await params;

  // Try WPRM recipe first, then fall back to regular post
  const recipe = await fetchRecipeBySlug(slug);
  const post = !recipe ? await fetchPostBySlug(slug) : null;

  if (!recipe && !post) {
    notFound();
  }

  if (recipe) {
    return <WPRMRecipeView recipe={recipe} />;
  }

  if (post) {
    return <PostView post={post} />;
  }

  notFound();
}

function WPRMRecipeView({
  recipe,
}: {
  recipe: NonNullable<Awaited<ReturnType<typeof fetchRecipeBySlug>>>;
}) {
  const r = recipe.recipe;
  const rating = Number(r.rating?.average) || 0;
  const ratingCount = Number(r.rating?.count) || 0;
  const totalTime = formatTime(parseInt(r.total_time) || 0);
  const prepTime = formatTime(parseInt(r.prep_time) || 0);
  const cookTime = formatTime(parseInt(r.cook_time) || 0);
  const summary = r.summary?.replace(/<[^>]*>/g, "").trim();

  return (
    <>
      <Navbar />
      <article className="mx-auto max-w-4xl px-4 py-12">
        <Link
          href="/#recipes"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary/80"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Recipes
        </Link>

        {/* Header */}
        <header className="mb-8">
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            {r.name}
          </h1>

          {/* Rating */}
          {ratingCount > 0 && (
            <div className="mt-4 flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.round(rating)
                        ? "fill-accent text-accent"
                        : "fill-muted text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                {rating.toFixed(1)} ({ratingCount}{" "}
                {ratingCount === 1 ? "rating" : "ratings"})
              </span>
            </div>
          )}

          {summary && (
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {summary}
            </p>
          )}
        </header>

        {/* Hero image */}
        {r.image_url && (
          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={r.image_url}
              alt={r.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              unoptimized
            />
          </div>
        )}

        {/* Meta bar */}
        <div className="mb-10 flex flex-wrap items-center gap-6 rounded-xl bg-card p-5 shadow-sm">
          {prepTime && (
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Prep
                </p>
                <p className="text-sm font-bold text-card-foreground">
                  {prepTime}
                </p>
              </div>
            </div>
          )}
          {cookTime && (
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Cook
                </p>
                <p className="text-sm font-bold text-card-foreground">
                  {cookTime}
                </p>
              </div>
            </div>
          )}
          {totalTime && (
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Total
                </p>
                <p className="text-sm font-bold text-card-foreground">
                  {totalTime}
                </p>
              </div>
            </div>
          )}
          {r.servings && (
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Servings
                </p>
                <p className="text-sm font-bold text-card-foreground">
                  {r.servings} {r.servings_unit}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Recipe content rendered from WP */}
        <div
          className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary prose-strong:text-foreground"
          dangerouslySetInnerHTML={{
            __html: recipe.content?.rendered ?? "",
          }}
        />
      </article>
      <Footer />
    </>
  );
}

function PostView({
  post,
}: {
  post: NonNullable<Awaited<ReturnType<typeof fetchPostBySlug>>>;
}) {
  const title = post.title.rendered.replace(/<[^>]*>/g, "");
  const imageUrl =
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    "/images/hero-schnitzel.jpg";

  return (
    <>
      <Navbar />
      <article className="mx-auto max-w-7xl mt-16 px-4 py-12">
        <Link
          href="/#recipes"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary/80"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Recipes
        </Link>

        <header className="mb-8">
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            {title}
          </h1>
          <time className="mt-3 block text-sm font-medium text-muted-foreground">
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </header>

        {/* <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            unoptimized={imageUrl.startsWith("http")}
          />
        </div> */}

        <div
          className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
      </article>
      <Footer />
    </>
  );
}
