const links = [
  { label: 'TikTok', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'YouTube', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-emerald-deep px-6 py-12 text-warm-white/70 md:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-right">
        <p className="font-heading text-lg font-bold text-warm-white">Norman Garden</p>

        <nav className="flex gap-6">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="transition-colors hover:text-mint-electric">
              {l.label}
            </a>
          ))}
        </nav>

        <p className="text-sm">© {new Date().getFullYear()} Norman Garden. כל הזכויות שמורות.</p>
      </div>
    </footer>
  )
}
