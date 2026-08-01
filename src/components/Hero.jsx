import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-emerald-deep">
      {/* soft ambient glow, no WebGL/particles */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-mint-electric/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-sage-soft/20 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-2 text-center md:order-1 md:text-right"
        >
          <span className="section-label">בקרוב · Norman Garden</span>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-warm-white md:text-6xl">
            העתיד של גידול עירוני
            <br />
            מגיע לבית שלך.
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg text-sage-soft md:mr-0 md:ml-auto">
            מגדל הידרופוני מודולרי + קהילת גידול חכמה — בקרוב.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row md:justify-end">
            <a href="#waitlist" className="btn-primary w-full sm:w-auto">
              הצטרפו לרשימת ההמתנה
            </a>
            <a href="#channel" className="btn-secondary w-full border-warm-white text-warm-white hover:bg-warm-white hover:text-emerald-deep sm:w-auto">
              צפו בסרטון הראשון
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="order-1 flex justify-center md:order-2"
        >
          <div className="relative flex h-80 w-80 items-center justify-center rounded-[3rem] glass-card md:h-96 md:w-96">
            <svg
              viewBox="0 0 200 260"
              className="h-3/4 w-3/4 drop-shadow-2xl"
              aria-label="איור מגדל Norman Garden"
            >
              <rect x="85" y="20" width="30" height="200" rx="15" className="fill-sage-soft" />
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
              <rect x="70" y="222" width="60" height="28" rx="8" className="fill-emerald-deep" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
