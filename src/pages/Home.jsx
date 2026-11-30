import { motion } from 'framer-motion';
import { FadeIn, GrainOverlay } from '../components/SectionVisuals';

export default function Home({ t, detailPages, openCampaignModal, setActiveModalId, videoIds }) {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[650px] w-full bg-deepCharcoal overflow-hidden flex items-center">
        <GrainOverlay />
        <div className="absolute inset-0 bg-black/30 z-10" />
        <motion.div
          className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none origin-center"
          style={{ backgroundImage: "url('/images/girl_heroShot_web.jpg')" }}
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, ease: "easeOut" }}
        />

        <div className="relative z-20 max-w-[1400px] mx-auto w-full px-6 pt-20">
          <FadeIn>
            <div className="max-w-3xl">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/70 mb-4 block">
                {t?.hero_small_label || "COMMUNITY INFRASTRUCTURE REHABILITATION INITIATIVE"}
              </span>
              <h1 className="text-[32px] sm:text-[42px] md:text-[64px] font-bold text-white tracking-[-0.02em] leading-[1.1] mb-6 drop-shadow-lg">
                {t?.hero_title || "Restoring Safe Mobility for the Mewoulou Community"}
              </h1>
              <p className="text-base md:text-lg text-white/90 font-normal leading-[1.8] mb-10 max-w-2xl drop-shadow-md">
                {t?.hero_paragraph || "SOLMA Foundation is coordinating a community-driven infrastructure rehabilitation initiative focused on drainage restoration, bridge reconstruction, road safety, and public mobility resilience in Mewoulou, Yaoundé VI."}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={openCampaignModal}
                  className="bg-solmaBlue text-white font-semibold text-[13px] tracking-wider uppercase px-8 py-4 rounded-full text-center hover:bg-solmaBlue/90 transition-all shadow-lg"
                >
                  {t?.support_initiative || "Support the Initiative"}
                </button>
                <button
                  onClick={() => setActiveModalId(videoIds.docEvidence)}
                  className="bg-white/10 border border-white/30 text-white font-semibold text-[13px] tracking-wider uppercase px-8 py-4 rounded-full text-center hover:bg-white/20 transition-all backdrop-blur-md"
                >
                  {t?.hero_button_watch || "Watch Documentary"}
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* APRIL RAINS ALERT SECTION */}
      <section className="py-20 md:py-24 bg-concreteGray/40 border-b border-concreteGray/70">
        <FadeIn className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[11px] font-bold tracking-[0.15em] text-earthBrown uppercase block mb-4">{t?.seasonal_risk_label || "Seasonal Emergency Risk"}</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-deepCharcoal mb-6">{t?.seasonal_risk_title || "April is only the beginning"}</h2>
          <p className="text-textSecondary text-base md:text-[18px] leading-[1.8] font-normal mb-8">
            {t?.seasonal_risk_p1 || "These images were documented during April rain conditions. In Yaoundé, heavier seasonal rains can intensify flooding, drainage overflow, erosion, unsafe school access, road instability, and mobility challenges for residents, traders, students, pedestrians, and public transport routes."}
          </p>
          <p className="text-textSecondary text-base md:text-[18px] leading-[1.8] font-normal mb-8">
            {t?.seasonal_risk_p2 || "Without early rehabilitation planning, the September rainy period may place greater pressure on community infrastructure and daily movement across the area."}
          </p>
          <p className="text-deepCharcoal font-semibold text-sm italic mb-8">
            {t?.seasonal_risk_p3 || "Early support helps SOLMA move from documentation to technical preparation before conditions worsen."}
          </p>
          <div className="h-[2px] w-16 bg-earthBrown/40 mx-auto" />
        </FadeIn>
      </section>

      <section className="py-24 md:py-32 max-w-[1400px] mx-auto px-6">
        <FadeIn className="max-w-3xl space-y-6">
          <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-solmaBlue">{t.about_small_label}</span>
          <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight">{t.about_title}</h2>
          <p className="text-textSecondary text-base md:text-[18px] leading-[1.8]">{t.about_p1}</p>
          <nav aria-label={t.nav_details} className="flex flex-wrap gap-x-8 gap-y-4 text-[13px] font-semibold uppercase tracking-widest">
            {detailPages.map(({ path, label }) => (
              <a key={path} href={path} className="text-solmaBlue hover:text-deepCharcoal transition-colors">{t[label]}</a>
            ))}
          </nav>
        </FadeIn>
      </section>
    </>
  );
}
