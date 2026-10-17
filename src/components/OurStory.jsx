import Reveal from './Reveal'

const pillars = [
  {
    title: 'גידול עירוני',
    text: 'טבע שחוזר הביתה — גם בדירה בלי חצר, בלי אדמה, בלי ניסיון קודם.',
    icon: '🌿',
  },
  {
    title: 'בריאות',
    text: 'ירקות ועשבי תיבול טריים, נקיים מחומרי הדברה, ישר מהמטבח שלכם.',
    icon: '🌱',
  },
  {
    title: 'אסתטיקה',
    text: 'עיצוב שמרגיש בבית — לא עוד "פרויקט גינון", אלא חפץ שאתם גאים בו.',
    icon: '✨',
  },
]

export default function OurStory() {
  return (
    <section className="bg-warm-white px-6 py-24 md:px-10" id="story">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <span className="section-label">הסיפור שלנו</span>
          <h2 className="mt-4 text-3xl font-bold text-emerald-deep md:text-4xl">
            למה Norman Garden קיים
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/80">
            לא עוד "גינון מסורתי". אנחנו בונים דרך חדשה לגדל אוכל בעיר — פשוטה,
            יפה, ומבוססת ידע אמיתי. Norman Garden נולד מתוך אמונה שלכל אחד
            מגיע חיבור לגידול, גם בלב הבטון.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="glass-card h-full rounded-2xl p-8 text-center transition-transform duration-300 hover:scale-[1.03]">
                <div className="text-4xl">{p.icon}</div>
                <h3 className="mt-4 text-xl font-bold text-emerald-deep">{p.title}</h3>
                <p className="mt-3 text-charcoal/70">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
