import { FadeIn } from '../components/SectionVisuals';

const ComplianceIcon = () => (
  <svg className="w-6 h-6 text-deepCharcoal stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default function Governance({ t }) {
  return (
    <section id="governance" className="py-24 md:py-32 bg-white border-t border-concreteGray/50 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-solmaBlue flex items-center gap-2">
                <ComplianceIcon /> {t?.governance_small_label || "Civic Integrity"}
              </span>
              <h1 className="text-[32px] md:text-[42px] font-bold tracking-tight leading-tight">{t?.governance_title || "Governance & Operational Transparency"}</h1>
              <div className="space-y-4 text-textSecondary text-base md:text-[18px] leading-[1.8]">
                <p>
                  {t?.governance_p1 || t?.governance_paragraph || "SOLMA Foundation operates as a formally structured nonprofit association with active administrative compliance, banking structure, and community-centered coordination processes intended to support responsible project management and transparent rehabilitation efforts."}
                </p>
                <p>
                  {t?.governance_p2 || "The initiative is structured around: nonprofit association governance, administrative compliance, financial organization, project documentation, institutional coordination, engineering consultation, and community participation."}
                </p>
                <p>
                  {t?.governance_p3 || "The project approach also includes communication with local administrative stakeholders, community representatives, and neighborhood leadership structures to support responsible infrastructure planning and public trust."}
                </p>
              </div>

              <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-textSecondary font-medium">
                {[
                  t?.governance_items?.[0] || "Association Legal Registration",
                  t?.governance_items?.[1] || "NIU / Tax Compliance Identity",
                  t?.governance_items?.[2] || "Official Bank Attestation Structures",
                  t?.governance_items?.[3] || "Institutional Consultation Paths"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-warmOffWhite/50 border border-concreteGray/60 rounded-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-solmaBlue flex-shrink-0" />
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 lg:pl-10 space-y-6">
              <div className="p-10 bg-warmOffWhite border border-concreteGray rounded-[18px] shadow-sm space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-solmaBlue/5 rounded-bl-full" />
                <h4 className="text-[11px] font-bold tracking-[0.15em] text-earthBrown uppercase relative z-10">{t?.governance_note_title || "Municipal & Administrative Balance"}</h4>
                <p className="text-base text-deepCharcoal/90 leading-[1.8] relative z-10 font-medium">
                  {t?.governance_note_p1 || "The initiative is developed with full awareness of local administrative procedures and community governance structures within Yaoundé VI. SOLMA seeks collaborative coordination with municipal stakeholders, quarter heads, local representatives, and relevant administrative authorities to encourage transparent and responsible implementation processes."}
                </p>
                <div className="h-[1px] bg-concreteGray w-full my-6 relative z-10" />
                <p className="text-sm text-textSecondary/80 italic relative z-10 leading-[1.7]">
                  <span className="font-semibold text-deepCharcoal not-italic">{t?.governance_note_p2 || "Verification Record Note:"}</span> {t?.governance_note_p2_text || "No political endorsements or non-public agreements are integrated within the governance structures of this foundation."}
                </p>
              </div>
              <section aria-labelledby="legal-registration-title" className="p-10 bg-warmOffWhite border border-concreteGray rounded-[18px] shadow-sm space-y-6">
                <h2 id="legal-registration-title" className="text-2xl md:text-3xl font-bold tracking-tight text-deepCharcoal">{t.governance_registration_title}</h2>
                <dl className="space-y-3 text-base text-textSecondary">
                  {[[t.registered_legal_name_label, t.registered_legal_name], ...t.registration_details].map(([label, value]) => (
                    <div key={label}>
                      <dt className="font-semibold text-deepCharcoal">{label}</dt>
                      <dd className="break-words">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
