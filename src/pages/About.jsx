import { FadeIn } from '../components/SectionVisuals';

export default function About({ t }) {
  return (
    <section id="about" className="py-24 md:py-32 max-w-[1400px] mx-auto px-6 scroll-mt-20">
      <FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-solmaBlue">{t?.about_small_label || "Institutional Identity"}</span>
            <h1 className="text-[32px] md:text-[42px] font-bold tracking-tight">{t?.about_title || "About SOLMA Foundation"}</h1>
            <div className="space-y-4 text-textSecondary text-base md:text-[18px] leading-[1.8]">
              <p>
                {t?.about_p1 || "SOLMA Foundation is a nonprofit community initiative focused on infrastructure rehabilitation, public mobility, drainage restoration, environmental resilience, and civic coordination within vulnerable urban communities."}
              </p>
              <p>
                {t.about_institutional_statement}
              </p>
              <dl className="space-y-2 text-base">
                {[t.founded, ...t.registration_details].map(([label, value]) => (
                  <div key={label} className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-deepCharcoal">{label}</dt>
                    <dd className="break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              <p>
                {t?.about_p2 || "The current operational focus is the Mewoulou infrastructure rehabilitation initiative in Yaoundé VI."}
              </p>
              <p>
                {t?.about_p3 || "The organization works through community participation, administrative coordination, engineering consultation, and transparent project planning to support long-term public infrastructure improvement."}
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-concreteGray rounded-[18px] aspect-square shadow-docMedia flex items-center justify-center relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('/images/p2_child_motocycle_web.jpg')" }}>
              <span className="text-[11px] text-textSecondary/90 font-medium px-4 py-3 absolute bottom-0 left-0 bg-warmOffWhite/95 backdrop-blur w-full text-center border-t border-concreteGray/50 uppercase tracking-widest">
                {t?.about_image_caption || "Mewoulou, Yaoundé VI — April 2026"}
              </span>
            </div>
          </div>
        </div>
      </FadeIn>
      <section aria-labelledby="about-digital-presence-title" className="mt-16 max-w-3xl">
        <FadeIn className="space-y-6">
          <h2 id="about-digital-presence-title" className="text-2xl md:text-3xl font-bold tracking-tight text-deepCharcoal">
            {t.about_digital_presence_title}
          </h2>
          <div className="space-y-4 text-textSecondary text-base md:text-[18px] leading-[1.8]">
            {t.about_digital_presence_paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </FadeIn>
      </section>
    </section>
  );
}
