import { FadeIn } from '../components/SectionVisuals';

export default function Mission({ t, language }) {
  return (
    <>
      {/* FUTURE VISION */}
      <section className="py-24 bg-white text-center">
        <FadeIn className="max-w-3xl mx-auto px-6">
          <span className="text-[11px] font-bold tracking-[0.15em] text-earthBrown uppercase block mb-4">{t?.vision_small_label || "Long Term Outlook"}</span>
          <h1 className="text-[32px] md:text-[42px] font-bold tracking-tight mb-6">{t?.vision_title || "The Evolution of SOLMA"}</h1>
          <p className="text-textSecondary text-base md:text-[18px] leading-[1.8]">
            {t?.vision_paragraph || "Beyond the current rehabilitation initiative, SOLMA aims to support future community-centered efforts related to sanitation, environmental resilience, safer public infrastructure, and sustainable mobility conditions in vulnerable urban environments across the sub-region."}
          </p>
          <div className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-deepCharcoal mb-6">{t.mission_objectives_title}</h2>
            <ul className="mx-auto w-fit list-disc pl-5 space-y-2 text-left text-textSecondary text-base md:text-[18px] leading-[1.8]">
              {t.mission_objectives.map((objective) => <li key={objective}>{objective}</li>)}
            </ul>
          </div>
        </FadeIn>
      </section>

      <section className="py-24 bg-warmOffWhite text-center border-t border-concreteGray/50">
        <FadeIn className="max-w-3xl mx-auto px-6">
          <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight mb-6">{t.community_engagement_title}</h2>
          <p className="text-textSecondary text-base md:text-[18px] leading-[1.8]">{t.community_engagement_paragraph}</p>
        </FadeIn>
      </section>

      {/* SDG ALIGNMENT */}
      <section className="py-24 bg-concreteGray/20 border-y border-concreteGray/50">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <FadeIn>
            <span className="text-[11px] font-bold tracking-[0.15em] text-textSecondary uppercase block mb-4">{t?.sdg_small_label || "Global Alignment"}</span>
            <h2 className="text-[32px] font-bold tracking-tight text-deepCharcoal mb-6">{t?.sdg_title || "Sustainable Development Goals"}</h2>
            <p className="text-textSecondary max-w-2xl mx-auto text-base leading-[1.8] mb-16">
              {t?.sdg_paragraph || "The Mewoulou infrastructure rehabilitation initiative directly maps to the United Nations framework for urban resilience, systemic public safety tracking, and humanitarian mobility parameters."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto justify-items-center items-center">
              {[
                {
                  inv: language === 'en' ? "/images/E_WEB_INVERTED_03.png" : "/images/F_SDG_inverted_WEB-03.png",
                  col: language === 'en' ? "/images/E_WEB_03.png" : "/images/F-WEB-Goal-03.png",
                  alt: t.sdg_goal_alts[0]
                },
                {
                  inv: language === 'en' ? "/images/E_WEB_INVERTED_06.png" : "/images/F_SDG_inverted_WEB-06.png",
                  col: language === 'en' ? "/images/E_WEB_06.png" : "/images/F-WEB-Goal-06.png",
                  alt: t.sdg_goal_alts[1]
                },
                {
                  inv: language === 'en' ? "/images/E_WEB_INVERTED_09.png" : "/images/F_SDG_inverted_WEB-09.png",
                  col: language === 'en' ? "/images/E_WEB_09.png" : "/images/F-WEB-Goal-09.png",
                  alt: t.sdg_goal_alts[2]
                }
              ].map((sdg, idx) => (
                <div key={idx} className="w-full max-w-[220px] aspect-square p-4 border border-concreteGray rounded-[18px] bg-white flex items-center justify-center shadow-sm cursor-pointer relative group transition-all duration-300 hover:border-solmaBlue/30 hover:shadow-md">
                  <img
                    src={sdg.inv}
                    alt={sdg.alt}
                    className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)] object-contain transition-opacity duration-300 opacity-100 group-hover:opacity-0 pointer-events-none"
                  />
                  <img
                    src={sdg.col}
                    alt=""
                    className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)] object-contain transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none"
                  />
                </div>
              ))}
            </div>

            <div className="mt-20 max-w-xl mx-auto">
              <img
                src={language === 'en' ? "/images/E_SDG_logo_Square_Transparent_WEB.png.png" : "/images/F_SDG_logo_Square_Transparent_WEB.png.png"}
                alt={t.sdg_logo_alt}
                className="h-14 mx-auto object-contain"
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
