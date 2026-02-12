import Link from "next/link"

const footerLinks = {
  Recipes: [
    { label: "Main Courses", href: "#" },
    { label: "Bread & Baked Goods", href: "#" },
    { label: "Soups & Stews", href: "#" },
    { label: "Desserts", href: "#" },
  ],
  Explore: [
    { label: "Popular Recipes", href: "#" },
    { label: "Seasonal Picks", href: "#" },
    { label: "Quick & Easy", href: "#" },
    { label: "For Beginners", href: "#" },
  ],
  Company: [
    { label: "Our Story", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Use", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight text-foreground"
            >
              New German
              <br />
              Cooking
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Authentic German cuisine, reimagined for the modern home cook.
              Guten Appetit!
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
                {category}
              </h4>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} New German Cooking. All rights
            reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Made with love in Berlin.
          </p>
        </div>
      </div>
    </footer>
  )
}
