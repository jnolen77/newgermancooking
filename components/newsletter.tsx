"use client"

import { useState } from "react"
import { Send } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section id="newsletter" className="bg-primary py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-primary-foreground/60">
            Stay in the loop
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl">
            Fresh recipes delivered
            <br />
            to your inbox.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-primary-foreground/70">
            Join our community of home cooks and get fresh German recipes,
            seasonal tips, and kitchen secrets delivered weekly.
          </p>

          {submitted ? (
            <div className="mt-10 rounded-2xl bg-primary-foreground/10 p-8">
              <p className="font-display text-xl font-bold text-primary-foreground">
                Wunderbar!
              </p>
              <p className="mt-2 text-sm text-primary-foreground/70">
                You{"'"}re on the list. Check your inbox for a welcome surprise.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 rounded-full bg-primary-foreground/10 px-6 py-4 text-sm font-medium text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary-foreground px-8 py-4 text-sm font-bold text-primary transition-all hover:bg-primary-foreground/90"
              >
                Subscribe
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
