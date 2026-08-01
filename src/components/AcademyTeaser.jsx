import Reveal from './Reveal'

const features = [
  'קורסים דיגיטליים מודרכים — מהיסודות ועד גידול מתקדם',
  'קהילה תומכת של גדלים עירוניים כמוכם',
  'ליווי שוטף, שאלות ותשובות, ותכנים בלעדיים',
]

export default function AcademyTeaser() {
  return (
    <section className="bg-emerald-deep px-6 py-24 text-warm-white md:px-10" id="academy">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="section-label">המוצר המרכזי</span>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            לא עוד עציץ — אלא ידע שמלווה אתכם לכל החיים.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage-soft">
            Norman Garden Academy היא קהילת הידע והתמיכה שתלווה אתכם מהצעד
            הראשון ועד לגינה עירונית פורחת. קורסים, קהילה, ומומחים — במקום
            אחד.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-card mt-12 rounded-3xl bg-warm-white/10 p-8 text-right md:p-10">
            <ul className="space-y-4">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-mint-electric text-xs font-bold text-emerald-deep">
                    ✓
                  </span>
                  <span className="text-warm-white/90">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <a href="#waitlist" className="btn-primary mt-10 inline-flex">
            הצטרפו לרשימת ההמתנה של Norman Garden Academy
          </a>
        </Reveal>
      </div>
    </section>
  )
}
