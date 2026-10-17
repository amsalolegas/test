import Reveal from './Reveal'

export default function TowerLimitedEdition() {
  return (
    <section className="bg-warm-white px-6 py-24 md:px-10" id="tower">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <Reveal className="order-2 md:order-1">
          <div className="glass-card flex aspect-square items-center justify-center rounded-[2.5rem] bg-sage-soft/10 p-10">
            <svg viewBox="0 0 200 260" className="h-full w-full drop-shadow-xl">
              <rect x="85" y="20" width="30" height="200" rx="15" className="fill-emerald-deep" />
              {[0, 1, 2, 3, 4].map((i) => (
                <ellipse
                  key={i}
                  cx="100"
                  cy={55 + i * 38}
                  rx="55"
                  ry="16"
                  className="fill-mint-electric"
                  opacity={0.9 - i * 0.08}
                />
              ))}
              <rect x="70" y="222" width="60" height="28" rx="8" className="fill-charcoal" />
            </svg>
          </div>
        </Reveal>

        <Reveal className="order-1 text-center md:order-2 md:text-right" delay={0.1}>
          <span className="section-label">Limited Edition</span>
          <h2 className="mt-4 text-3xl font-bold text-emerald-deep md:text-4xl">
            לא מוצר מדף.
          </h2>
          <p className="mt-4 text-3xl font-bold text-emerald-deep md:text-4xl">
            מגדל שמייצג את מה שאנחנו מאמינים בו.
          </p>
          <p className="mx-auto mt-6 max-w-md text-lg text-charcoal/70 md:mr-0 md:ml-auto">
            כל מגדל Norman Garden מיוצר בכמות מוגבלת בלבד — לא מוצר נפח, אלא
            סמל למה שאנחנו בונים. הרישום לרשימת ההמתנה מבטיח לכם מקום מהמנה
            הראשונה.
          </p>
          <a href="#waitlist" className="btn-secondary mt-8 inline-flex">
            הירשמו לרשימת ההמתנה
          </a>
        </Reveal>
      </div>
    </section>
  )
}
