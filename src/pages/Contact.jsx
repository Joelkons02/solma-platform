import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../components/SectionVisuals';
import { trackFormConversion } from '../googleAds';

export default function Contact({ t }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'
  const submissionPending = useRef(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (submissionPending.current) return;
    submissionPending.current = true;
    setFormStatus('submitting');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "1b44b13c-2b74-4af8-bf8d-55c5e5f59c70",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: "New Operational Message from SOLMA Website"
        }),
      });

      if (response.ok && (await response.json())?.success === true) {
        trackFormConversion();
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus('idle');
        alert(t.form_routing_error);
      }
    } catch (error) {
      setFormStatus('idle');
      alert(t.form_network_error);
    } finally {
      submissionPending.current = false;
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-warmOffWhite scroll-mt-20 border-t border-concreteGray/50">
      <div className="max-w-[1400px] mx-auto px-6">
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-solmaBlue block mb-3">{t?.contact_small_label || "Communications Control"}</span>
                <h1 className="text-[32px] md:text-[42px] font-bold tracking-tight text-deepCharcoal leading-tight">{t?.contact_title || "Contact SOLMA"}</h1>
              </div>
              <p className="text-textSecondary leading-[1.8] text-base md:text-lg font-normal">
                {t?.contact_paragraph || "For administrative inquiries, institutional coordination protocols, or high-fidelity asset verification requests, use the verified channels below."}
              </p>
              <div className="space-y-4 text-base text-deepCharcoal pt-4">
                <p className="flex items-center gap-3">
                  <span className="font-bold text-[11px] tracking-widest uppercase text-textSecondary w-32">{t?.contact_email_label || "Email Contact"}</span>
                  <a href="mailto:support@solmafoundation.org" className="min-w-0 break-words hover:text-solmaBlue transition-colors font-medium">support@solmafoundation.org</a>
                </p>
                <div className="h-[1px] w-full bg-concreteGray/60" />
                <p className="flex items-center gap-3">
                  <span className="font-bold text-[11px] tracking-widest uppercase text-textSecondary w-32">{t?.contact_registry_label || "Registry Info"}</span>
                  <a href="mailto:info@solmafoundation.org" className="min-w-0 break-words hover:text-solmaBlue transition-colors font-medium">info@solmafoundation.org</a>
                </p>
                <div className="h-[1px] w-full bg-concreteGray/60" />
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[11px] tracking-widest uppercase text-textSecondary w-32 pt-0.5">{t.contact_hq_label}</span>
                  <address className="not-italic font-medium leading-relaxed text-textSecondary">
                    {t.registered_address.map((line) => <span key={line} className="block">{line}</span>)}
                  </address>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white p-8 md:p-10 rounded-[18px] border border-concreteGray/80 shadow-sm">
                {formStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-8 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-solmaBlue/10 flex items-center justify-center text-solmaBlue mb-2">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-deepCharcoal">{t?.form_success_title || "Message Received"}</h3>
                    <p className="text-sm text-textSecondary max-w-sm">{t?.form_success_msg || "Your operational message has been successfully routed to the SOLMA Foundation registry. We will review and respond shortly."}</p>
                    <button onClick={() => setFormStatus('idle')} className="mt-4 text-[11px] font-bold uppercase tracking-widest text-solmaBlue hover:text-deepCharcoal transition-colors">
                      {t?.form_submit_another || "Submit Another Inquiry"}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2.5">
                        <label className="text-[11px] font-bold tracking-widest uppercase text-deepCharcoal/80">{t?.form_name_label || "Full Name"}</label>
                        <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="p-4 border border-concreteGray/80 rounded bg-warmOffWhite/20 text-sm outline-none focus:border-solmaBlue transition-colors" placeholder={t?.form_name_placeholder || "Enter your full identity details..."} />
                      </div>
                      <div className="flex flex-col gap-2.5">
                        <label className="text-[11px] font-bold tracking-widest uppercase text-deepCharcoal/80">{t?.form_email_label || "Email Address"}</label>
                        <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="p-4 border border-concreteGray/80 rounded bg-warmOffWhite/20 text-sm outline-none focus:border-solmaBlue transition-colors" placeholder={t?.form_email_placeholder || "Enter your contact vector..."} />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2.5">
                      <div className="flex justify-between items-end">
                        <label className="text-[11px] font-bold tracking-widest uppercase text-deepCharcoal/80">{t?.form_message_label || "Message Body"}</label>
                        <span className={`text-[10px] font-bold tracking-widest ${formData.message.length > 1900 ? 'text-red-500' : 'text-textSecondary/60'}`}>{formData.message.length} / 2000</span>
                      </div>
                      <textarea required maxLength={2000} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows={5} className="p-4 border border-concreteGray/80 rounded bg-warmOffWhite/20 text-sm outline-none focus:border-solmaBlue resize-none transition-colors" placeholder={t?.form_message_placeholder || "Type your official communication content here..."}></textarea>
                    </div>
                    <button disabled={formStatus === 'submitting'} type="submit" className="w-full bg-deepCharcoal text-white text-[12px] font-bold uppercase tracking-widest py-4 rounded hover:bg-solmaBlue disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-sm">
                      {formStatus === 'submitting' ? (t?.form_routing || 'Routing Message...') : (t?.form_submit || 'Submit Operational Message')}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
