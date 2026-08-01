import Reveal from './Reveal'

const formats = [
  { title: 'Urban Green Home', he: 'בית ירוק עירוני', icon: '🏙️' },
  { title: "Beginner's Journey", he: 'המסע של המתחילים', icon: '🌾' },
  { title: 'Science', he: 'המדע שמאחורי הצמיחה', icon: '🔬' },
  { title: 'Behind the Scenes', he: 'מאחורי הקלעים', icon: '🎬' },
]

export default function ChannelPreview() {
  return (
    <section className="bg-sage-soft/20 px-6 py-24 md:px-10" id="channel">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <span className="section-label">הערוץ</span>
          <h2 className="mt-4 text-3xl font-bold text-emerald-deep md:text-4xl">
            עקבו אחרי המסע שלנו
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-charcoal/70">
            הסרטון הראשון שלנו כבר בעריכה. בינתיים — הצצה לפורמטים שבדרך.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-card mx-auto mt-12 flex aspect-video max-w-2xl items-center justify-center rounded-3xl">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint-electric text-2xl text-emerald-deep">
                ▶
              </div>
              <p className="mt-4 font-heading font-semibold text-emerald-deep">
                הסרטון הראשון — בקרוב
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {formats.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="glass-card rounded-2xl p-6 text-center transition-transform duration-300 hover:scale-[1.04] hover:shadow-xl">
                <div className="text-3xl">{f.icon}</div>
                <p className="mt-3 text-sm font-bold text-emerald-deep">{f.he}</p>
                <p className="text-xs text-charcoal/50">{f.title}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
