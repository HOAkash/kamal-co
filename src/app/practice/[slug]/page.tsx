"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { use } from "react";

// ── Re-used helpers (copy from page.tsx or import from a shared lib) ──────────
interface IconProps { d: string; size?: number; stroke?: string; fill?: string; }
const Icon = ({ d, size = 24, stroke = "currentColor", fill = "none" }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const icons: Record<string, string> = {
  scale: "M12 3v18M3 9l9-6 9 6M5 21h14M8 21v-4a4 4 0 018 0v4",
  gavel: "M14 4l6 6-10 10-6-6 10-10zM7 14l-4 4M16 3l5 5",
  shield: "M12 2l7 4v6c0 5-3.5 9.74-7 11C8.5 21.74 5 17 5 12V6l7-4z",
  users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  building: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4",
  briefcase: "M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2",
  phone: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
  check: "M20 6L9 17l-5-5",
  arrow: "M5 12h14M12 5l7 7-7 7",
  arrowLeft: "M19 12H5M12 19l-7-7 7-7",
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z M12 2a10 10 0 100 20A10 10 0 0012 2z",
};

const gold = "#B8975A";
const navy = "#1A2744";

interface ContactFormData { name: string; email: string; phone: string; caseType: string; message: string; }
interface FaqItem { q: string; a: string; }
interface AreaContentItem { title: string; icon: string; tagline: string; intro: string; services: string[]; faq: FaqItem[]; }

// ── All practice area content ─────────────────────────────────────────────────
const areaContent: Record<string, AreaContentItem> = {
  "criminal-law": {
    title: "Criminal Law",
    icon: "gavel",
    tagline: "Uncompromising Defense. Strategic Prosecution.",
    intro: "Our criminal law practice is built on three decades of courtroom experience, from bail hearings to the most complex criminal trials in India. We defend the accused and represent victims with equal dedication.",
    services: [
      "Bail Applications & Anticipatory Bail",
      "Defense in Sessions & High Court Trials",
      "White Collar Crime Defense",
      "Cyber Crime & Financial Fraud",
      "NDPS & Narcotics Cases",
      "Cheque Bounce & 138 NI Act",
      "Domestic Violence Defense & Prosecution",
      "Appeal & Revision Petitions",
    ],
    faq: [
      { q: "What should I do immediately after arrest?", a: "Contact a lawyer immediately. You have the right to remain silent and the right to legal representation. Do not give any statement to police without your lawyer present." },
      { q: "How long does a criminal trial take?", a: "Duration varies greatly — simple cases may conclude in 6–18 months while complex matters can extend to several years. We work to expedite proceedings wherever possible." },
      { q: "Can bail be granted in all criminal cases?", a: "Bail eligibility depends on the nature of the offence. Bailable offences allow bail as of right; non-bailable offences require court discretion. We assess your specific situation immediately." },
    ],
  },
  "civil-litigation": {
    title: "Civil Litigation",
    icon: "scale",
    tagline: "Resolving Disputes. Protecting Rights.",
    intro: "From contract disputes to recovery suits, our civil litigation team provides comprehensive legal representation across all civil courts in India, with a focus on efficient resolution and maximum recovery.",
    services: [
      "Contract Disputes & Enforcement",
      "Money Recovery Suits",
      "Injunctions & Interim Relief",
      "Declaratory Suits",
      "Specific Performance of Contracts",
      "Arbitration & Mediation",
      "Appeals in High Court & Supreme Court",
      "Execution of Decrees",
    ],
    faq: [
      { q: "What is the limitation period for civil suits?", a: "Most civil suits have a 3-year limitation period from the date of cause of action, though this varies by type of claim. It is critical to file promptly." },
      { q: "Can civil disputes be settled out of court?", a: "Yes, and we actively encourage mediation and negotiated settlements where appropriate, as they save time and costs while preserving relationships." },
      { q: "What is the difference between civil and criminal cases?", a: "Civil cases involve disputes between private parties seeking compensation or specific relief, while criminal cases involve the state prosecuting an individual for an offence against society." },
    ],
  },
  "family-divorce-law": {
    title: "Family & Divorce Law",
    icon: "users",
    tagline: "Compassionate Counsel. Decisive Action.",
    intro: "Family legal matters require both legal precision and human sensitivity. Our team handles divorce, custody, maintenance, and adoption with discretion, compassion, and a focus on the best interests of all involved.",
    services: [
      "Contested & Mutual Consent Divorce",
      "Child Custody & Visitation Rights",
      "Alimony & Maintenance",
      "Domestic Violence Protection Orders",
      "Matrimonial Property Division",
      "Adoption Proceedings",
      "Marriage Registration",
      "NRI Matrimonial Disputes",
    ],
    faq: [
      { q: "How long does a mutual consent divorce take?", a: "Mutual consent divorce typically takes 6–18 months, with a mandatory 6-month cooling-off period that may be waived by courts in certain circumstances." },
      { q: "How is child custody determined?", a: "Courts prioritize the best interests of the child, considering factors like age, existing relationship with each parent, stability, and the child's preferences (if old enough)." },
      { q: "Can I claim maintenance even before divorce is finalized?", a: "Yes. Interim maintenance can be claimed during the pendency of divorce proceedings under Section 24 of the Hindu Marriage Act or applicable personal law." },
    ],
  },
  "corporate-law": {
    title: "Corporate Law",
    icon: "briefcase",
    tagline: "Empowering Business. Mitigating Risk.",
    intro: "We provide end-to-end corporate legal services to businesses of all sizes — from startups to multinational corporations. Our corporate team combines deep legal expertise with commercial insight.",
    services: [
      "Company Incorporation & Compliance",
      "Mergers & Acquisitions",
      "Joint Ventures & Partnerships",
      "Contract Drafting & Review",
      "Corporate Governance",
      "Regulatory & Compliance Advisory",
      "Employment Law",
      "Dispute Resolution & Arbitration",
    ],
    faq: [
      { q: "What legal structure is best for my startup?", a: "For most startups seeking investment, a Private Limited Company offers the best combination of investor-friendliness, liability protection, and operational flexibility." },
      { q: "How do you handle M&A transactions?", a: "We manage the full lifecycle — due diligence, structuring, negotiation, documentation, regulatory filings, and post-merger integration advisory." },
      { q: "Do you handle employment disputes?", a: "Yes. We handle both employer and employee matters including wrongful termination, POSH compliance, non-compete clauses, and settlement agreements." },
    ],
  },
  "property-disputes": {
    title: "Property Disputes",
    icon: "building",
    tagline: "Securing Your Rightful Property.",
    intro: "Property disputes in India are among the most complex legal matters. Our specialized team navigates title issues, encroachment disputes, landlord-tenant conflicts, and real estate transactions with precision.",
    services: [
      "Title Verification & Due Diligence",
      "Partition Suits",
      "Landlord-Tenant Disputes & Eviction",
      "Property Fraud & Forgery Cases",
      "RERA Complaints",
      "Builder-Buyer Disputes",
      "Encroachment & Boundary Disputes",
      "Property Registration & Documentation",
    ],
    faq: [
      { q: "How do I verify if a property title is clear?", a: "Title verification involves reviewing the chain of ownership (going back 30+ years), checking encumbrances, verifying revenue records, and confirming regulatory approvals." },
      { q: "What is RERA and how can it help me?", a: "RERA (Real Estate Regulation Act) protects homebuyers from builder delays and fraud. We file RERA complaints and represent clients before the RERA Authority." },
      { q: "Can a landlord evict a tenant without notice?", a: "No. Eviction requires due legal process, including proper notice and court proceedings in most cases. Forcible eviction is illegal." },
    ],
  },
  "high-court-litigation": {
    title: "High Court Litigation",
    icon: "shield",
    tagline: "Appellate Excellence. Constitutional Authority.",
    intro: "Our High Court practice spans all jurisdictions across India. We appear before High Courts in writ matters, appeals, revisions, and original side jurisdiction, backed by exceptional research and advocacy.",
    services: [
      "Writ Petitions (Habeas Corpus, Mandamus, Certiorari)",
      "Criminal Appeals & Revisions",
      "Civil Appeals & Second Appeals",
      "Anticipatory Bail in High Court",
      "PIL (Public Interest Litigation)",
      "Constitutional Challenges",
      "Service Law Matters",
      "Tax & Revenue Appeals",
    ],
    faq: [
      { q: "When should I approach the High Court?", a: "When lower courts have not provided relief, when fundamental rights are violated, or when constitutional questions arise. We assess the appropriate forum for every case." },
      { q: "What is a writ petition?", a: "A writ is a constitutional remedy for enforcing fundamental rights or correcting jurisdictional errors by lower courts or authorities. High Courts have original writ jurisdiction under Article 226." },
      { q: "How long do High Court matters take?", a: "High Court timelines vary by state and nature of matter — urgent matters (like bail or stay orders) can be heard within days, while final hearings may take 1–5 years." },
    ],
  },
  "supreme-court": {
    title: "Supreme Court",
    icon: "star",
    tagline: "The Apex. The Final Word.",
    intro: "Appearance before the Supreme Court of India demands elite legal advocacy. Our Supreme Court practice handles Special Leave Petitions, constitutional matters, and landmark litigation that shapes Indian law.",
    services: [
      "Special Leave Petitions (SLP)",
      "Constitutional Writ Petitions",
      "Criminal Appeals",
      "Civil Appeals",
      "PIL before Supreme Court",
      "Curative Petitions",
      "Contempt of Court",
      "Transfer Petitions",
    ],
    faq: [
      { q: "When can I file a case in the Supreme Court?", a: "Generally after exhausting High Court remedies, or when fundamental rights are at stake. Special Leave Petitions can challenge any High Court judgment." },
      { q: "What is an SLP?", a: "A Special Leave Petition under Article 136 is an appeal to the Supreme Court seeking permission to challenge any court or tribunal judgment. It is discretionary — the Court selects cases of constitutional importance." },
      { q: "Do I need a Supreme Court advocate?", a: "Yes. Only advocates-on-record enrolled with the Supreme Court can file matters there. We work with the finest AoRs in Delhi for all Supreme Court matters." },
    ],
  },
};

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  );
}

export default function PracticePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const area = areaContent[slug];
  const [formData, setFormData] = useState<ContactFormData>({ name: "", email: "", phone: "", message: "", caseType: "" });
  const [formSent, setFormSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const cardBorder = "rgba(184,151,90,0.2)";
  const cardBg = "rgba(255,255,255,0.04)";

  if (!area) {
    return (
      <div style={{ minHeight: "100vh", background: "#0A0E1A", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 }}>
        <h1 style={{ color: "#E8E2D5", fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "2rem" }}>Page Not Found</h1>
        <Link href="/" style={{ color: gold, textDecoration: "none", fontSize: 14, letterSpacing: "0.1em" }}>← Back to Home</Link>
      </div>
    );
  }

  const handleSubmit = () => {
    if (formData.name && formData.email) setFormSent(true);
  };

  return (
    <div style={{ background: "#0A0E1A", color: "#E8E2D5", fontFamily: "'Georgia', serif", minHeight: "100vh" }}>

      {/* Top nav bar */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,14,26,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(184,151,90,0.15)", height: 64, display: "flex", alignItems: "center", padding: "0 2rem", justifyContent: "space-between" }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <motion.div whileHover={{ x: -3 }} style={{ display: "flex", alignItems: "center", gap: 8, color: gold, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
            <Icon d={icons.arrowLeft} size={16} stroke={gold} />
            Back to Home
          </motion.div>
        </Link>
        <div style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: 16, color: gold, letterSpacing: "0.05em" }}>KAMAL & CO</div>
        <motion.button whileHover={{ scale: 1.04 }}
          onClick={() => document.getElementById("consult-form")?.scrollIntoView({ behavior: "smooth" })}
          style={{ background: gold, color: "#0A0E1A", border: "none", cursor: "pointer", padding: "9px 20px", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2 }}>
          Get Consultation
        </motion.button>
      </div>

      {/* Hero */}
      <section style={{ paddingTop: 120, paddingBottom: "6rem", padding: "120px 2rem 6rem", background: "linear-gradient(160deg, #060912 0%, #0A1628 60%, #0A0E1A 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "30%", right: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(184,151,90,0.07) 0%, transparent 70%)" }} />
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
            style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(184,151,90,0.12)", border: `1px solid rgba(184,151,90,0.3)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
            <Icon d={icons[area.icon]} size={32} stroke={gold} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>
            Practice Area
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: 400, marginBottom: 16, lineHeight: 1.1, color: "#E8E2D5" }}>
            {area.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{ fontSize: "1.2rem", color: gold, fontStyle: "italic", letterSpacing: "0.05em", marginBottom: 24 }}>
            {area.tagline}
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            style={{ fontSize: "1rem", color: "#9B8E7A", lineHeight: 1.85, maxWidth: 680, margin: "0 auto" }}>
            {area.intro}
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "5rem 2rem", background: "#0D1120" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 400, color: "#E8E2D5", marginBottom: "2.5rem", textAlign: "center" }}>
              Our <em style={{ color: gold }}>Services</em>
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {area.services.map((s: string, i: number) => (
              <Reveal key={i} delay={i * 0.06}>
                <motion.div whileHover={{ borderColor: gold, x: 4 }}
                  style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 4, padding: "1.2rem 1.5rem", display: "flex", alignItems: "center", gap: 14, transition: "border-color 0.3s" }}>
                  <div style={{ width: 28, height: 28, minWidth: 28, borderRadius: "50%", background: "rgba(184,151,90,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon d={icons.check} size={13} stroke={gold} />
                  </div>
                  <span style={{ fontSize: "0.92rem", color: "#C8C0B0", lineHeight: 1.4 }}>{s}</span>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "5rem 2rem", background: "#0A0E1A" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 400, color: "#E8E2D5", marginBottom: "2.5rem", textAlign: "center" }}>
              Frequently Asked <em style={{ color: gold }}>Questions</em>
            </h2>
          </Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {area.faq.map((item: FaqItem, i: number) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div style={{ background: cardBg, border: `1px solid ${openFaq === i ? gold : cardBorder}`, borderRadius: 4, overflow: "hidden", transition: "border-color 0.3s" }}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ width: "100%", background: "none", border: "none", padding: "1.4rem 1.6rem", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", color: "#E8E2D5", fontFamily: "'Georgia', serif" }}>
                    <span style={{ fontSize: "0.98rem", fontWeight: 600, textAlign: "left", lineHeight: 1.4 }}>{item.q}</span>
                    <motion.span animate={{ rotate: openFaq === i ? 45 : 0 }} style={{ color: gold, fontSize: "1.4rem", minWidth: 24, display: "flex", alignItems: "center", justifyContent: "center", marginLeft: 12 }}>+</motion.span>
                  </button>
                  <AnimatePresenceLocal open={openFaq === i}>
                    <div style={{ padding: "0 1.6rem 1.4rem", fontSize: "0.9rem", color: "#9B8E7A", lineHeight: 1.85 }}>{item.a}</div>
                  </AnimatePresenceLocal>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="consult-form" style={{ padding: "6rem 2rem", background: navy }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>Free Consultation</div>
              <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 400, color: "#E8E2D5", marginBottom: 12 }}>
                Discuss Your <em style={{ color: gold }}>{area.title}</em> Matter
              </h2>
              <p style={{ fontSize: "0.9rem", color: "#9B8E7A", lineHeight: 1.8 }}>
                Share your case details and one of our senior {area.title} lawyers will reach out within 24 hours for a confidential consultation.
              </p>
            </div>
          </Reveal>

          {formSent ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              style={{ background: "rgba(184,151,90,0.1)", border: "1px solid rgba(184,151,90,0.35)", borderRadius: 4, padding: "4rem 2rem", textAlign: "center" }}>
              <div style={{ fontSize: "3.5rem", marginBottom: 20 }}>⚖️</div>
              <h3 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.6rem", color: "#E8E2D5", marginBottom: 14 }}>Consultation Request Received</h3>
              <p style={{ color: "#9B8E7A", lineHeight: 1.85, maxWidth: 420, margin: "0 auto 28px" }}>
                Thank you for reaching out. A senior {area.title} lawyer from Kamal & Co will contact you within 24 hours for a confidential case assessment.
              </p>
              <Link href="/">
                <motion.button whileHover={{ scale: 1.04 }}
                  style={{ background: gold, color: "#0A0E1A", border: "none", cursor: "pointer", padding: "13px 30px", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2 }}>
                  ← Back to Home
                </motion.button>
              </Link>
            </motion.div>
          ) : (
            <Reveal>
              <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${cardBorder}`, borderRadius: 4, padding: "2.5rem" }}>
                {/* Name + Phone row */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 18 }}>
                  {[{ field: "name", label: "Full Name", type: "text", placeholder: "Rajesh Kumar" }, { field: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210" }].map(({ field, label, type, placeholder }) => (
                    <div key={field}>
                      <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: gold, marginBottom: 8 }}>{label}</label>
                      <input type={type} placeholder={placeholder} value={formData[field as keyof ContactFormData]}
                        onChange={e => setFormData((p: ContactFormData) => ({ ...p, [field]: e.target.value }))}
                        style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(184,151,90,0.2)", borderRadius: 2, padding: "13px 14px", fontSize: "0.9rem", color: "#E8E2D5", outline: "none", boxSizing: "border-box", fontFamily: "'Georgia', serif" }}
                        onFocus={e => (e.target as HTMLInputElement).style.borderColor = gold} onBlur={e => (e.target as HTMLInputElement).style.borderColor = "rgba(184,151,90,0.2)" } />
                    </div>
                  ))}
                </div>

                {/* Email */}
                <div style={{ marginBottom: 18 }}>
                  <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: gold, marginBottom: 8 }}>Email Address</label>
                  <input type="email" placeholder="your@email.com" value={formData.email}
                    onChange={e => setFormData((p: ContactFormData) => ({ ...p, email: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(184,151,90,0.2)", borderRadius: 2, padding: "13px 14px", fontSize: "0.9rem", color: "#E8E2D5", outline: "none", boxSizing: "border-box", fontFamily: "'Georgia', serif" }}
                    onFocus={e => e.target.style.borderColor = gold} onBlur={e => e.target.style.borderColor = "rgba(184,151,90,0.2)" } />
                </div>

                {/* Case type pre-filled */}
                <div style={{ marginBottom: 18 }}>
                  <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: gold, marginBottom: 8 }}>Practice Area</label>
                  <div style={{ background: "rgba(184,151,90,0.08)", border: "1px solid rgba(184,151,90,0.3)", borderRadius: 2, padding: "13px 14px", fontSize: "0.9rem", color: gold, fontStyle: "italic" }}>
                    {area.title}
                  </div>
                </div>

                {/* Message */}
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: gold, marginBottom: 8 }}>Describe Your Matter</label>
                  <textarea rows={5} placeholder="Please briefly describe your legal situation, timeline, and any specific concerns you have..."
                    value={formData.message} onChange={e => setFormData((p: ContactFormData) => ({ ...p, message: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(184,151,90,0.2)", borderRadius: 2, padding: "13px 14px", fontSize: "0.9rem", color: "#E8E2D5", outline: "none", resize: "vertical", boxSizing: "border-box", fontFamily: "'Georgia', serif", minHeight: 120 }}
                    onFocus={e => (e.target as HTMLTextAreaElement).style.borderColor = gold} onBlur={e => (e.target as HTMLTextAreaElement).style.borderColor = "rgba(184,151,90,0.2)" } />
                </div>

                {/* Privacy note */}
                <p style={{ fontSize: "0.78rem", color: "#9B8E7A", marginBottom: 20, lineHeight: 1.6 }}>
                  🔒 All information shared is strictly confidential and protected by attorney-client privilege.
                </p>

                <motion.button whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(184,151,90,0.3)" }} whileTap={{ scale: 0.97 }}
                  onClick={handleSubmit}
                  style={{ width: "100%", background: gold, color: "#0A0E1A", border: "none", cursor: "pointer", padding: "16px", fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2, fontFamily: "'Georgia', serif" }}>
                  Request Free Consultation
                </motion.button>

                <div style={{ textAlign: "center", marginTop: 20 }}>
                  <p style={{ fontSize: "0.82rem", color: "#9B8E7A" }}>Or call us directly:</p>
                  <a href="tel:+918041235678" style={{ color: gold, textDecoration: "none", fontSize: "1rem", fontFamily: "'Palatino Linotype', Palatino, serif", letterSpacing: "0.05em" }}>
                    +91 80 4123 5678
                  </a>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Other practice areas */}
      <section style={{ padding: "4rem 2rem", background: "#0A0E1A" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <h3 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.4rem", fontWeight: 400, color: "#E8E2D5", marginBottom: "1.5rem", textAlign: "center" }}>
              Explore Other <em style={{ color: gold }}>Practice Areas</em>
            </h3>
          </Reveal>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {(Object.entries(areaContent) as [string, AreaContentItem][]).filter(([k]) => k !== slug).map(([k, v]) => (
              <Link key={k} href={`/practice/${k}`} style={{ textDecoration: "none" }}>
                <motion.div whileHover={{ borderColor: gold, y: -2 }}
                  style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 2, padding: "10px 18px", fontSize: 12, letterSpacing: "0.08em", color: "#9B8E7A", cursor: "pointer", transition: "all 0.25s" }}>
                  {v.title}
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #060912; }
        ::-webkit-scrollbar-thumb { background: #B8975A; border-radius: 3px; }
        @media (max-width: 600px) { .two-col { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}

// Simple local AnimatePresence replacement for FAQ
function AnimatePresenceLocal({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
      transition={{ duration: 0.3 }} style={{ overflow: "hidden" }}>
      {children}
    </motion.div>
  );
}