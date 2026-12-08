import { FadeIn, GrainOverlay } from '../components/SectionVisuals';

const BridgeIcon = () => (
  <svg className="w-6 h-6 text-deepCharcoal stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 20h18" />
    <path d="M6 20v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
    <path d="M4 12h16" />
    <path d="M12 12v2" />
    <path d="M8 12v2" />
    <path d="M16 12v2" />
    <path d="m3 8 9-4 9 4" />
  </svg>
);

const ElevationIcon = () => (
  <svg className="w-6 h-6 text-deepCharcoal stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20h16" />
    <path d="m4 16 6-6 4 4 6-6" />
    <path d="M16 8h4v4" />
  </svg>
);

const DrainageIcon = () => (
  <svg className="w-6 h-6 text-deepCharcoal stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v18" />
    <path d="m17 16-5 5-5-5" />
    <path d="m17 8-5 5-5-5" />
  </svg>
);

const MobilityIcon = () => (
  <svg className="w-6 h-6 text-deepCharcoal stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="1" />
    <path d="m9 22 2-6v-4l-2-1-1.5 2" />
    <path d="m13 22-2-6" />
    <path d="m12 10 4 1.5 2-1.5" />
    <path d="m17 22-2-6" />
  </svg>
);

export default function Projects({ t, setActiveModalId, videoIds }) {
  return (
    <>
      {/* CURRENT PROJECT */}
      <section id="project" className="py-24 md:py-32 max-w-[1400px] mx-auto px-6 scroll-mt-20">
        <FadeIn>
          <div className="max-w-3xl mb-16">
            <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-solmaBlue mb-3 block">{t?.project_small_label || "Technical Blueprint"}</span>
            <h1 className="text-[32px] md:text-[42px] font-bold tracking-tight mb-6 leading-tight">{t?.project_title || "Mewoulou Bridge & Drainage Rehabilitation Initiative"}</h1>
            <div className="space-y-4 text-textSecondary text-base md:text-[18px] leading-[1.8]">
              <p>
                {t?.project_p1 || "SOLMA Foundation is coordinating an early-stage infrastructure rehabilitation initiative focused on drainage improvement, bridge rehabilitation planning, safer pedestrian mobility, environmental recovery, and roadway stabilization in Mewoulou, Yaoundé VI."}
              </p>
              <p>
                {t?.project_p2 || "The initiative is designed to encourage structured collaboration between community stakeholders, municipal authorities, technical construction professionals, and local administrative structures to support safe and sustainable implementation."}
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <BridgeIcon />, tag: "01", title: t?.project_c1_title || "New Bridge Construction", desc: t?.project_c1_desc || "Raised reinforced public bridge structure designed to withstand severe runoff pressure points." },
              { icon: <ElevationIcon />, tag: "02", title: t?.project_c2_title || "2.5m Road Elevation", desc: t?.project_c2_desc || "Reducing dangerous slope instability and optimizing safer traffic transitions across structural paths." },
              { icon: <DrainageIcon />, tag: "03", title: t?.project_c3_title || "Drainage Rehabilitation", desc: t?.project_c3_desc || "Expanding internal channel dimensions to resolve long-term water backing and structural flooding." },
              { icon: <MobilityIcon />, tag: "04", title: t?.project_c4_title || "Mobility Safety", desc: t?.project_c4_desc || "Targeted corridor safety reinforcements explicitly sheltering schools, pedestrians, and transport users." }
            ].map((component, idx) => (
              <div key={idx} className="bg-white border border-concreteGray/60 p-8 rounded-[18px] shadow-sm flex flex-col justify-between group hover:shadow-docMedia hover:border-concreteGray transition-all duration-500">
                <div>
                  <div className="flex items-center justify-between border-b border-concreteGray/40 pb-5 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-warmOffWhite flex items-center justify-center text-deepCharcoal group-hover:bg-solmaBlue/10 group-hover:text-solmaBlue transition-colors duration-500">
                      {component.icon}
                    </div>
                    <span className="text-[11px] font-bold text-textSecondary/50 tracking-[0.2em]">{component.tag}</span>
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-deepCharcoal group-hover:text-solmaBlue transition-colors duration-500">{component.title}</h3>
                  <p className="text-sm text-textSecondary leading-[1.7]">{component.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-16 p-8 md:p-12 bg-white border border-concreteGray/50 rounded-[18px] shadow-sm">
            <h3 className="text-2xl font-bold tracking-tight text-deepCharcoal mb-6">{t?.project_note_title1 || "Road Safety & Elevation Concerns"}</h3>
            <div className="space-y-4 text-textSecondary text-base leading-[1.8]">
              <p>{t?.project_note_p1 || "Current roadway and bridge access conditions in parts of Mewoulou present mobility and safety challenges during rainy periods, particularly around steep slope transitions, erosion zones, and flooded pedestrian access routes."}</p>
              <p>{t?.project_note_p1_2 || t?.project_note_p2 || "Proposed rehabilitation considerations include safer elevation transitions, improved drainage flow, and more stable mobility access intended to reduce roadway and environmental safety risks affecting residents, schools, pedestrians, motorcycles, and local transport circulation."}</p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* THE PROBLEM SECTION */}
      <section id="problem" className="py-24 md:py-32 bg-white scroll-mt-20 border-y border-concreteGray/50">
        <div className="max-w-[1400px] mx-auto px-6">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
              <div className="lg:col-span-5">
                <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-earthBrown mb-3 block">{t?.problem_small_label || "Documentary Evidence"}</span>
                <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight mb-6 leading-tight">{t?.problem_title || "Infrastructure & Environmental Challenges"}</h2>
                <div className="space-y-4 text-textSecondary text-base md:text-[18px] leading-[1.8]">
                  <p>
                    {t?.problem_p1 || "Flooding, blocked drainage systems, erosion, roadway degradation, and unmanaged waste accumulation continue to affect mobility and environmental conditions in parts of Mewoulou during seasonal rain periods."}
                  </p>
                  <p>
                    {t?.problem_p2 || "Residents, school routes, pedestrians, traders, motorcycles, and local transport circulation are increasingly affected by unstable road access and water overflow conditions."}
                  </p>
                  <div className="mt-8 p-6 border-l-2 border-earthBrown/50 bg-warmOffWhite/40 rounded-r-lg text-sm text-textSecondary/90 space-y-3">
                    <p>{t?.problem_note_p1 || "The current bridge and drainage structure contribute to flooding overflow, road erosion, mobility instability, and difficult pedestrian circulation during rainy conditions."}</p>
                    <p>{t?.problem_note_p2 || "The steep elevation surrounding the infrastructure area has also contributed to safety concerns and reported mobility accidents affecting residents and transport users."}</p>
                  </div>
                </div>
              </div>

              {/* Staggered CSS Grid Multi-Column Realism Layout */}
              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="rounded-[18px] overflow-hidden shadow-docMedia relative bg-concreteGray aspect-[4/5] bg-cover bg-center" style={{ backgroundImage: `url('/images/p1_flood_people_web.jpg')` }}>
                     <span className="absolute bottom-4 left-4 text-[10px] text-white/90 font-medium px-3 py-1.5 bg-black/40 backdrop-blur rounded uppercase tracking-widest">{t?.problem_card1_tag || "Flooding Overflow"}</span>
                  </div>
                  <div className="p-6 bg-warmOffWhite/50 border border-concreteGray/50 rounded-[18px]">
                    <h3 className="font-bold text-deepCharcoal mb-2">{t?.problem_card2_title || "School Access Pressure"}</h3>
                    <p className="text-sm text-textSecondary leading-[1.6]">{t?.problem_card2_desc || "Erosion paths directly impacting primary community school foot traffic and local youth movement vectors."}</p>
                  </div>
                  <div className="p-6 bg-warmOffWhite/50 border border-concreteGray/50 rounded-[18px]">
                    <h3 className="font-bold text-deepCharcoal mb-2">{t?.problem_card3_title || "Drainage Obstruction"}</h3>
                    <p className="text-sm text-textSecondary leading-[1.6]">{t?.problem_card3_desc || "Accumulated environmental waste choking standard runoff escape channels and redirecting currents."}</p>
                  </div>
                </div>
                <div className="space-y-6 md:pt-16">
                  <div className="p-6 bg-warmOffWhite/50 border border-concreteGray/50 rounded-[18px]">
                    <h3 className="font-bold text-deepCharcoal mb-2">{t?.problem_card4_title || "Unsafe Public Mobility"}</h3>
                    <p className="text-sm text-textSecondary leading-[1.6]">{t?.problem_card4_desc || "Pedestrians forced onto shifting terrain and steep, slippery slope vectors next to open channels."}</p>
                  </div>
                  <div className="rounded-[18px] overflow-hidden shadow-docMedia relative bg-concreteGray aspect-[4/5] bg-cover bg-center" style={{ backgroundImage: `url('/images/p4_long_road_garbage_web.jpg')` }}>
                     <span className="absolute bottom-4 left-4 text-[10px] text-white/90 font-medium px-3 py-1.5 bg-black/40 backdrop-blur rounded uppercase tracking-widest">{t?.problem_card5_tag || "Waste Accumulation"}</span>
                  </div>
                  <div className="p-6 bg-warmOffWhite/50 border border-concreteGray/50 rounded-[18px]">
                    <h3 className="font-bold text-deepCharcoal mb-2">{t?.problem_card6_title || "Roadway Degradation"}</h3>
                    <p className="text-sm text-textSecondary leading-[1.6]">{t?.problem_card6_desc || "Deep structural degradation restricting local transport circulation, goods exchange, and emergency vehicle access."}</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* HUMAN IMPACT */}
      <section className="py-24 md:py-32 bg-warmOffWhite scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="aspect-[4/3] bg-concreteGray rounded-[18px] shadow-docMedia bg-cover bg-center overflow-hidden" style={{ backgroundImage: "url('/images/p3_woman_walking_web.jpg')" }}>
                  <span className="text-[11px] text-white/90 font-medium p-4 absolute bottom-0 left-0 bg-black/30 backdrop-blur-md w-full text-center uppercase tracking-widest">
                    {t?.human_impact_caption || "Mewoulou, Yaoundé VI — Daily pedestrian navigation"}
                  </span>
                </div>
              </div>
              <div className="order-1 lg:order-2 space-y-6 lg:pl-12">
                <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-solmaBlue">{t?.human_impact_small_label || "Civic Reality"}</span>
                <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight text-deepCharcoal leading-tight">{t?.human_impact_title || "Human Impact & Daily Mobility"}</h2>
                <div className="space-y-4 text-textSecondary text-base md:text-[18px] leading-[1.8]">
                  <p>
                    {t?.human_impact_p1 || "Residents continue adapting to difficult environmental and roadway conditions during rainy periods, often navigating unstable pedestrian routes, flooded access points, erosion zones, and compromised mobility corridors."}
                  </p>
                  <p>
                    {t?.human_impact_p2 || "Children, students, traders, and families are among those most directly affected by deteriorating drainage and transportation conditions across these vital community lifelines."}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* DOCUMENTARY EVIDENCE & VIDEO SYSTEM */}
      <section id="documentation" className="py-24 md:py-32 bg-deepCharcoal text-white relative overflow-hidden scroll-mt-20">
        <GrainOverlay />
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32">
              <div className="lg:col-span-5 space-y-6">
                <span className="text-[11px] font-bold tracking-[0.2em] text-earthBrown uppercase block">{t?.doc_evidence_small_label || "Video Manifest 01"}</span>
                <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight leading-tight">{t?.doc_evidence_title || "Documentary Evidence"}</h2>
                <p className="text-white/70 leading-[1.8] text-base md:text-lg font-light">
                  {t?.doc_evidence_paragraph || "Visual documentation from Mewoulou highlighting environmental, mobility, drainage, and infrastructure conditions affecting surrounding communities. Each segment presents raw, un-embellished tracking frames of daily logistics."}
                </p>
                <button
                  onClick={() => setActiveModalId(videoIds.docEvidence)}
                className="bg-solmaBlue text-white text-[11px] font-bold uppercase tracking-widest px-8 py-4 rounded-full shadow-lg hover:bg-solmaBlue/90 transition-all mt-4"
                >
                  {t?.doc_evidence_button || "Documentary Evidence — 1:12"}
                </button>
              </div>
              <div className="lg:col-span-7">
                <div
                  className="aspect-video bg-black rounded-xl shadow-2xl relative group cursor-pointer overflow-hidden border border-white/10"
                  onClick={() => setActiveModalId(videoIds.docEvidence)}
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center z-10">
                    <div className="w-16 h-16 rounded-full bg-solmaBlue flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                      <svg className="w-6 h-6 text-white fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                  <div className="w-full h-full bg-cover bg-center mix-blend-luminosity transform group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('/images/thumb-evidence.jpg')" }} />
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 order-last lg:order-first">
                <div
                  className="aspect-video bg-black rounded-xl shadow-2xl relative group cursor-pointer overflow-hidden border border-white/10"
                  onClick={() => setActiveModalId(videoIds.communityMobility)}
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center z-10">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border border-white/30 shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                      <svg className="w-6 h-6 text-white fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                  <div className="w-full h-full bg-cover bg-center mix-blend-luminosity transform group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('/images/thumb-mobility.jpg')" }} />
                </div>
              </div>
              <div className="lg:col-span-5 space-y-6">
                <span className="text-[11px] font-bold tracking-[0.2em] text-earthBrown uppercase block">{t?.community_engagement_small_label || "Video Manifest 02"}</span>
                <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight leading-tight">{t?.community_engagement_title || "Community Engagement & Local Action"}</h2>
                <p className="text-white/70 leading-[1.8] text-base md:text-lg font-light">
                  {t?.community_engagement_paragraph || "SOLMA works alongside residents, community representatives, and local stakeholders to support documentation, awareness, coordination, and rehabilitation preparation efforts around environmental and infrastructure challenges."}
                </p>
                <button
                  onClick={() => setActiveModalId(videoIds.communityMobility)}
                className="border border-white/30 text-white text-[11px] font-bold uppercase tracking-widest px-8 py-4 rounded-full hover:bg-white/10 transition-all mt-4 backdrop-blur-sm"
                >
                  {t?.community_engagement_button || "Community Mobility — 1:03"}
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* IMPLEMENTATION PHASES */}
      <section id="phases" className="py-24 md:py-32 bg-white scroll-mt-20 border-t border-concreteGray/50">
        <div className="max-w-[1400px] mx-auto px-6">
          <FadeIn>
            <div className="max-w-3xl mb-16">
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-earthBrown mb-3 block">{t?.phases_small_label || "Project Lifecycle"}</span>
              <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight mb-6 leading-tight">{t?.phases_title || "Phased Implementation Framework"}</h2>
              <p className="text-textSecondary text-base md:text-[18px] leading-[1.8]">
                {t?.phases_paragraph || "Infrastructure rehabilitation activities requiring structural engineering standards, bridge planning, and public roadway safety considerations are split across independent verification milestones."}
              </p>
            </div>
          </FadeIn>

          <div className="space-y-8 max-w-5xl">
            {[
              {
                phase: "Phase 1",
                title: t?.phase1_title || "Assessment, Coordination & Technical Preparation",
                status: t?.phase1_status || "Active Focus",
                timeline: t.phase1_time,
                items: t?.phase1_items || ["environmental documentation", "drainage assessment", "technical consultations", "preliminary bridge planning", "mobility assessment", "institutional coordination", "administrative preparation", "operational structuring", "community engagement"],
                style: "border-l-[3px] border-solmaBlue bg-warmOffWhite/40"
              },
              {
                phase: "Phase 2",
                title: t?.phase2_title || "Rehabilitation Mobilization & Site Preparation",
                status: t?.phase2_status || "Planned",
                timeline: t.phase2_time,
                items: t?.phase2_items || ["environmental clearing coordination", "temporary mobility preparation", "municipal logistics coordination", "equipment preparation", "rehabilitation scheduling", "community mobilization support"],
                style: "border-l-[3px] border-concreteGray bg-transparent"
              },
              {
                phase: "Phase 3",
                title: t?.phase3_title || "Infrastructure Rehabilitation Execution",
                status: t?.phase3_status || "Future Implementation",
                timeline: t.phase3_time,
                items: t?.phase3_items || ["bridge rehabilitation implementation", "roadway stabilization", "drainage rehabilitation", "erosion mitigation support", "safer mobility improvements"],
                note: t?.phase3_note || "Technical implementation activities are expected to involve qualified construction and engineering coordination aligned with public infrastructure safety considerations.",
                style: "border-l-[3px] border-concreteGray bg-transparent"
              }
            ].map((p, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className={`p-8 md:p-10 rounded-r-[18px] border-y border-r border-concreteGray/40 ${p.style}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <span className="text-sm font-bold uppercase tracking-widest text-deepCharcoal">{p.phase} — {p.title}</span>
                    <span className={`text-[10px] font-bold tracking-[0.15em] uppercase px-4 py-1.5 rounded w-fit ${idx === 0 ? 'bg-solmaBlue/10 text-solmaBlue' : 'bg-concreteGray/50 text-textSecondary'}`}>{p.status}</span>
                  </div>
                  {/* Dynamic Timeline Subheader row */}
                  <div className="text-xs font-mono text-earthBrown font-bold uppercase tracking-wider mt-1 mb-5">
                    <span>{t?.phases_timeline_label || "Timeline"}: {p.timeline}</span>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 text-sm text-textSecondary leading-[1.6]">
                    {p.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-earthBrown/40 mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {p.note && (
                    <div className="mt-8 p-5 bg-concreteGray/20 border border-concreteGray/50 rounded-lg text-sm text-textSecondary leading-[1.7] italic">
                      {p.note}
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <p className="mt-6 max-w-4xl text-sm italic leading-[1.7] text-textSecondary">{t.phases_timeline_note}</p>
            <div className="mt-12 p-6 bg-solmaBlue/5 border-l-2 border-solmaBlue text-sm text-deepCharcoal/90 max-w-4xl leading-[1.7] rounded-r-lg">
              <span className="font-bold uppercase tracking-wider text-[11px] block mb-2 text-solmaBlue">{t?.phases_donation_statement_label || "Donation Execution Statement:"}</span>
              {t?.phases_donation_statement_text || "SOLMA Foundation is currently focused on early-stage project preparation, documentation, technical coordination, and community mobilization to support long-term infrastructure rehabilitation efforts. Support contributions help sustain operational preparation activities and future implementation readiness."}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* TECHNICAL & INSTITUTIONAL COORDINATION */}
      <section className="py-24 md:py-32 bg-warmOffWhite border-t border-concreteGray/50">
        <div className="max-w-[1400px] mx-auto px-6">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-deepCharcoal mb-6">{t?.coord_title1 || "Municipal & Administrative Coordination"}</h3>
                <div className="space-y-4 text-textSecondary text-base leading-[1.8]">
                  <p>{t?.coord_p1_1 || "The initiative is developed with awareness of local administrative procedures and community governance structures within Yaoundé VI."}</p>
                  <p>{t?.coord_p1_2 || "SOLMA seeks collaborative coordination with municipal stakeholders, quarter heads, local representatives, and relevant administrative authorities to encourage transparent and responsible implementation processes."}</p>
                </div>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-deepCharcoal mb-6">{t?.coord_title2 || "Technical Infrastructure Planning"}</h3>
                <div className="space-y-4 text-textSecondary text-base leading-[1.8]">
                  <p>{t?.coord_p2_1 || "Infrastructure rehabilitation activities requiring structural engineering standards, bridge planning, and public roadway safety considerations are intended to involve qualified technical construction professionals and recognized public works expertise."}</p>
                  <p>{t?.coord_p2_2 || "SOLMA aims to collaborate with experienced construction and engineering actors during later implementation phases to support compliance with infrastructure safety expectations and sustainable execution practices."}</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
