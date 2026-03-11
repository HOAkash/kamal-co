"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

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
  map: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 10a1 1 0 100-2 1 1 0 000 2",
  arrow: "M5 12h14M12 5l7 7-7 7",
  check: "M20 6L9 17l-5-5",
  menu: "M3 12h18M3 6h18M3 18h18",
  x: "M18 6L6 18M6 6l12 12",
  quote: "M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z",
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z M12 2a10 10 0 100 20A10 10 0 0012 2z",
  arrowUp: "M12 19V5M5 12l7-7 7 7",
  sun: "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 5a7 7 0 100 14A7 7 0 0012 5z",
  moon: "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
  linkedin: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z",
  facebook: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
  twitter: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
  instagram: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5z",
  youtube: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z",
};

// ── Types ─────────────────────────────────────────────────────────────────────
interface AnimatedCounterProps { target: string | number; suffix?: string; duration?: number; }
interface ContactFormData { name: string; email: string; phone: string; caseType: string; message: string; }
interface PopupFormData { name: string; email: string; phone: string; message: string; }

// ── Animated Counter ──────────────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = "", duration = 2.5 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const num = parseInt(target.toString(), 10);
    const step = num / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= num) { setCount(num); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ── Reveal ────────────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, direction = "up" }: { children: React.ReactNode; delay?: number; direction?: "up" | "down" | "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: direction === "up" ? 40 : direction === "down" ? -40 : 0, x: direction === "left" ? 40 : direction === "right" ? -40 : 0 }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}>
      {children}
    </motion.div>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────
export const practiceAreas = [
  { title: "Criminal Law", slug: "criminal-law", desc: "Vigorous defense and prosecution services across all criminal matters from bail hearings to complex trials.", icon: "gavel", color: "#8B2020" },
  { title: "Civil Litigation", slug: "civil-litigation", desc: "Comprehensive civil dispute resolution with strategic litigation support for individuals and businesses.", icon: "scale", color: "#1A4A7A" },
  { title: "Family & Divorce Law", slug: "family-divorce-law", desc: "Sensitive, expert handling of matrimonial disputes, child custody, alimony, and family settlements.", icon: "users", color: "#5A2D7A" },
  { title: "Corporate Law", slug: "corporate-law", desc: "End-to-end corporate legal services: M&A, contracts, compliance, governance, and dispute resolution.", icon: "briefcase", color: "#1A5A3A" },
  { title: "Property Disputes", slug: "property-disputes", desc: "Expert navigation of property rights, title disputes, tenancy conflicts, and real estate transactions.", icon: "building", color: "#7A4A1A" },
  { title: "High Court Litigation", slug: "high-court-litigation", desc: "Skilled representation before High Courts with deep procedural expertise and proven track record.", icon: "shield", color: "#1A4A5A" },
  { title: "Supreme Court", slug: "supreme-court", desc: "Elite appellate advocacy before the Supreme Court of India on constitutional and landmark matters.", icon: "star", color: "#5A4A1A" },
];



const team = [
  { name: "Adv. Rajan Kamal", role: "Senior Partner", spec: "Criminal & Constitutional Law", exp: "30+ Years", initials: "RK", color: "#B8975A" },
  { name: "Adv. Priya Sharma", role: "Partner", spec: "Corporate & Commercial Law", exp: "18 Years", initials: "PS", color: "#4A6FA5" },
  { name: "Adv. Vikram Nair", role: "Partner", spec: "Property & Civil Law", exp: "15 Years", initials: "VN", color: "#2C5F6E" },
  { name: "Adv. Ananya Rao", role: "Senior Associate", spec: "Family & Divorce Law", exp: "10 Years", initials: "AR", color: "#7C4A8A" },
];

const testimonials = [
  { name: "Rajesh Mehta", role: "Business Owner, Mumbai", text: "Kamal & Co navigated an extremely complex corporate dispute with precision and grace. Their strategic counsel saved our company millions. Truly world-class legal expertise.", rating: 5 },
  { name: "Sunita Krishnan", role: "Client, Bangalore", text: "During the most difficult period of my life, the team handled my divorce case with compassion and professionalism. I felt supported every step of the way.", rating: 5 },
  { name: "Dr. Arjun Patel", role: "CEO, Delhi", text: "Their Supreme Court representation was nothing short of brilliant. The attention to detail and depth of legal argument was extraordinary. Highly recommended.", rating: 5 },
];

const offices = ["Bangalore", "Hyderabad", "Delhi", "Mumbai", "Chennai"];

const blogPosts = [
  { title: "Understanding Property Rights in Modern India", category: "Property Law", read: "5 min read" },
  { title: "Complete Guide to the Divorce Process", category: "Family Law", read: "8 min read" },
  { title: "Cybercrime: What Are Your Legal Options?", category: "Criminal Law", read: "6 min read" },
];

const socialLinks = [
  { name: "Facebook", icon: "facebook", url: "https://facebook.com/kamalandco", color: "#1877F2" },
  { name: "Instagram", icon: "instagram", url: "https://instagram.com/kamalandco", color: "#E4405F" },
  { name: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/company/kamalandco", color: "#0A66C2" },
  { name: "Twitter", icon: "twitter", url: "https://twitter.com/kamalandco", color: "#1DA1F2" },
  { name: "YouTube", icon: "youtube", url: "https://youtube.com/@kamalandco", color: "#FF0000" },
  { name: "WhatsApp", icon: "whatsapp", url: "https://wa.me/916363666979", color: "#25D366" },
];

// ── Navbar ────────────────────────────────────────────────────────────────────
interface NavbarProps { isDark: boolean; setDarkMode: (v: boolean) => void; active?: string; }
export function Navbar({ isDark, setDarkMode, active = "" }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 80], ["rgba(10,14,26,0)", "rgba(10,14,26,0.97)"]);
  const gold = "#B8975A";
  const textMuted = "#9B8E7A";
  const navLinks = ["Services", "Team", "About", "Testimonials", "Blog", "Contact"];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: navBg, backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(184,151,90,0.1)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <motion.div whileHover={{ scale: 1.02 }} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
            <Image src="/komal.png" alt="Kamal & Co Logo" width={44} height={44} style={{ objectFit: "contain", borderRadius: 4 }} />
            <div>
              <div style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: 18, fontWeight: 700, color: gold, letterSpacing: "0.05em", lineHeight: 1 }}>KAMAL & CO</div>
              <div style={{ fontSize: 9, letterSpacing: "0.2em", color: textMuted, textTransform: "uppercase" }}>Advocates & Legal Consultants</div>
            </div>
          </motion.div>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: 28 }} className="desktop-nav">
          {navLinks.map(l => (
            active === l.toLowerCase()
              ? <span key={l} style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: gold, fontFamily: "'Georgia', serif", borderBottom: `1px solid ${gold}`, paddingBottom: 2 }}>{l}</span>
              : l === "Services"
                ? <Link key={l} href="/#services" style={{ textDecoration: "none" }}>
                    <motion.span whileHover={{ color: gold }} style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: textMuted, fontFamily: "'Georgia', serif", cursor: "pointer" }}>{l}</motion.span>
                  </Link>
                : <motion.button key={l} onClick={() => scrollTo(l)} whileHover={{ color: gold }}
                    style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: textMuted, fontFamily: "'Georgia', serif" }}>
                    {l}
                  </motion.button>
          ))}
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={() => scrollTo("contact")}
            style={{ background: gold, color: "#0A0E1A", border: "none", cursor: "pointer", padding: "10px 22px", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2, fontFamily: "'Georgia', serif" }}>
            Consult Now
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} onClick={() => setDarkMode(!isDark)}
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(184,151,90,0.2)", borderRadius: "50%", width: 38, height: 38, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon d={isDark ? icons.sun : icons.moon} size={16} stroke={gold} />
          </motion.button>
        </div>

        <motion.button whileTap={{ scale: 0.9 }} onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer" }} className="mobile-menu-btn">
          <Icon d={menuOpen ? icons.x : icons.menu} size={24} stroke={gold} />
        </motion.button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            style={{ overflow: "hidden", background: "#0D1120", borderTop: "1px solid rgba(184,151,90,0.1)" }}>
            <div style={{ padding: "1rem 2rem", display: "flex", flexDirection: "column", gap: 16 }}>
              {navLinks.map(l => (
                <button key={l} onClick={() => scrollTo(l)}
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", color: "#E8E2D5", textAlign: "left", fontFamily: "'Georgia', serif" }}>
                  {l}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
interface FooterProps { isDark: boolean; }
export function Footer({ isDark }: FooterProps) {
  const gold = "#B8975A";
  const textMuted = "rgba(155,142,122,0.6)";
  const bg = isDark ? "#060912" : "#F8F6F0";

  return (
    <footer style={{ background: bg, borderTop: "1px solid rgba(184,151,90,0.15)", padding: "5rem 2rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: "3rem" }}>

          {/* Brand + Social */}
          <div>
            <div style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: 22, color: gold, marginBottom: 8, letterSpacing: "0.05em" }}>KAMAL & CO</div>
            <div style={{ fontSize: 11, color: textMuted, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>Advocates & Legal Consultants</div>
            <p style={{ fontSize: "0.85rem", color: textMuted, lineHeight: 1.8, marginBottom: 24 }}>
              Three decades of legal excellence serving clients across India&apos;s courts from district level to the Supreme Court.
            </p>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: gold, marginBottom: 14 }}>Follow Us</div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {socialLinks.map((s) => (
                <motion.a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, backgroundColor: s.color, borderColor: s.color }}
                  whileTap={{ scale: 0.95 }} title={s.name}
                  style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(184,151,90,0.2)", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", transition: "all 0.3s" }}>
                  <Icon d={icons[s.icon]} size={16} stroke="#E8E2D5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Practice Areas */}
          <div>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: gold, marginBottom: 20 }}>Practice Areas</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {practiceAreas.map(area => (
                <li key={area.slug}>
                  <Link href={`/practice/${area.slug}`} style={{ textDecoration: "none" }}>
                    <motion.span whileHover={{ color: gold }} style={{ fontSize: "0.85rem", color: textMuted, cursor: "pointer", display: "block", transition: "color 0.2s" }}>
                      → {area.title}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: gold, marginBottom: 20 }}>Quick Links</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {[{ label: "About Us", href: "/#about" }, { label: "Our Team", href: "/#team" }, { label: "Testimonials", href: "/#testimonials" }, { label: "Legal Blog", href: "/#blog" }, { label: "Contact Us", href: "/#contact" }].map(item => (
                <li key={item.label}>
                  <Link href={item.href} style={{ textDecoration: "none" }}>
                    <motion.span whileHover={{ color: gold }} style={{ fontSize: "0.85rem", color: textMuted, cursor: "pointer", display: "block", transition: "color 0.2s" }}>
                      {item.label}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: gold, marginBottom: 20 }}>Contact</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: "mail", text: "info@kamalandco.in" },
                { icon: "phone", text: "Bangalore  +91 6363666979" },
                { icon: "phone", text: "Hyderabad  +91 7899752900" },
                { icon: "phone", text: "New Delhi  +91 9731581947" },
                { icon: "phone", text: "Mumbai  +91 9902951947" },
                { icon: "phone", text: "Chennai  +91 9008581947" },
              ].map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ opacity: 0.5, minWidth: 14 }}><Icon d={icons[c.icon]} size={14} stroke={gold} /></div>
                  <span style={{ fontSize: "0.85rem", color: textMuted, lineHeight: 1.5, whiteSpace: "nowrap" }}>{c.text}</span>
                </div>
              ))}
              <motion.a href="https://wa.me/916363666979" target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#25D366", color: "#FFF", borderRadius: 2, padding: "10px 16px", textDecoration: "none", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700, marginTop: 8 }}>
                <Icon d={icons.whatsapp} size={16} stroke="#FFF" />
                Chat on WhatsApp
              </motion.a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(184,151,90,0.1)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ fontSize: "0.8rem", color: "rgba(155,142,122,0.4)" }}>© 2024 Kamal & Co Advocates. All rights reserved. Bar Council Reg. No. KAR/ADV/2024</div>
          <div style={{ display: "flex", gap: 16 }}>
            {["Privacy Policy", "Terms of Service", "Disclaimer"].map(l => (
              <span key={l} style={{ fontSize: "0.8rem", color: "rgba(155,142,122,0.4)", cursor: "pointer" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── Home Page ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [formData, setFormData] = useState<ContactFormData>({ name: "", email: "", phone: "", caseType: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const [formSending, setFormSending] = useState(false);

  // Popup state
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [popupForm, setPopupForm] = useState<PopupFormData>({ name: "", email: "", phone: "", message: "" });
  const [popupSent, setPopupSent] = useState(false);
  const [popupSending, setPopupSending] = useState(false);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 200]);

  const gold = "#B8975A";
  const navy = "#1A2744";
  const bg = darkMode ? "#0A0E1A" : "#F8F6F0";
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)";
  const cardBorder = darkMode ? "rgba(184,151,90,0.2)" : "rgba(10,14,26,0.12)";
  const text = darkMode ? "#E8E2D5" : "#1A1A2E";
  const textMuted = darkMode ? "#9B8E7A" : "#6B6B7B";

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  // ── Popup handlers ──
  const openPopup = (title: string) => {
    setSelectedService(title);
    setPopupSent(false);
    setPopupForm({ name: "", email: "", phone: "", message: "" });
  };

  const closePopup = () => {
    setSelectedService(null);
    setPopupSent(false);
    setPopupForm({ name: "", email: "", phone: "", message: "" });
  };

 const handlePopupSubmit = async () => {
    if (!popupForm.name || !popupForm.email) return;
    setPopupSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: popupForm.name,
          email: popupForm.email,
          phone: popupForm.phone,
          message: popupForm.message,
          caseType: selectedService,
        }),
      });
      if (res.ok) {
        setPopupSent(true);
      } else {
        const err = await res.json();
        alert(err.error || "Something went wrong. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setPopupSending(false);
    }
  };

  // ── Main contact form handler ──
  const handleContactSubmit = async () => {
    if (!formData.name || !formData.email) return;
    setFormSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) setFormSent(true);
      else alert("Something went wrong. Please try again.");
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setFormSending(false);
    }
  };

  const inputStyle = (border: string) => ({
    width: "100%",
    background: darkMode ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)",
    border: `1px solid ${border}`,
    borderRadius: 2,
    padding: "14px",
    fontSize: "0.95rem",
    color: text,
    outline: "none",
    boxSizing: "border-box" as const,
    fontFamily: "'Georgia', serif",
  });

  return (
    <div style={{ background: bg, color: text, fontFamily: "'Georgia', serif", overflowX: "hidden", transition: "background 0.4s" }}>
      <Navbar isDark={darkMode} setDarkMode={setDarkMode} />

    {/* ── HERO ── */}
      <section id="hero" style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <motion.div style={{ position: "absolute", inset: 0, y: heroY }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #060912 0%, #0A1628 40%, #0D1F3C 70%, #0A0E1A 100%)" }} />
          {[...Array(8)].map((_, i) => (
            <div key={i} style={{ position: "absolute", left: `${10 + i * 12}%`, top: 0, bottom: 0, width: 1, background: `rgba(184,151,90,${0.03 + i * 0.005})` }} />
          ))}
          <div style={{ position: "absolute", top: "20%", right: "15%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(184,151,90,0.08) 0%, transparent 70%)" }} />
        </motion.div>

        {/* ── LARGE ANIMATED SCALES OF JUSTICE ── */}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.35, pointerEvents: "none" }}>
          <svg
            width="1200"
            height="1100"
            viewBox="-15 55 230 110"
            fill="none"
            stroke={gold}
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Central pole */}
            <line x1="100" y1="70" x2="100" y2="140" stroke={gold} strokeWidth="0.8" />

            {/* Base */}
            <line x1="75" y1="140" x2="125" y2="140" stroke={gold} strokeWidth="1.2" />
            <line x1="85" y1="140" x2="85" y2="148" stroke={gold} strokeWidth="0.8" />
            <line x1="115" y1="140" x2="115" y2="148" stroke={gold} strokeWidth="0.8" />
            <line x1="78" y1="148" x2="122" y2="148" stroke={gold} strokeWidth="1" />

            {/* Top ornament */}
            <circle cx="100" cy="67" r="3" stroke={gold} strokeWidth="0.8" />

            {/* LEFT PAN */}
            <motion.g
              animate={{ rotate: [-3, 3, -3, 3, -3] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.5, 0.8, 1] }}
              style={{ originX: "15px", originY: "75px" }}
            >
              <line x1="15" y1="75" x2="3"  y2="110" stroke={gold} strokeWidth="0.5" strokeDasharray="2,1.5" />
              <line x1="15" y1="75" x2="27" y2="110" stroke={gold} strokeWidth="0.5" strokeDasharray="2,1.5" />
              <path d="M-5,110 Q3,116 15,116 Q27,116 35,110 Z" stroke={gold} strokeWidth="0.7" fill={gold} fillOpacity="0.08" />
              <line x1="-5" y1="110" x2="35" y2="110" stroke={gold} strokeWidth="0.7" />
            </motion.g>

            {/* RIGHT PAN */}
            <motion.g
              animate={{ rotate: [3, -3, 3, -3, 3] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.5, 0.8, 1] }}
              style={{ originX: "185px", originY: "75px" }}
            >
              <line x1="185" y1="75" x2="173" y2="110" stroke={gold} strokeWidth="0.5" strokeDasharray="2,1.5" />
              <line x1="185" y1="75" x2="197" y2="110" stroke={gold} strokeWidth="0.5" strokeDasharray="2,1.5" />
              <path d="M165,110 Q173,116 185,116 Q197,116 205,110 Z" stroke={gold} strokeWidth="0.7" fill={gold} fillOpacity="0.08" />
              <line x1="165" y1="110" x2="205" y2="110" stroke={gold} strokeWidth="0.7" />
            </motion.g>

            {/* Crossbeam — rotates from center pivot */}
            <motion.g
              animate={{ rotate: [-3, 3, 0, 3, -3] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.5, 0.8, 1] }}
              style={{ originX: "100px", originY: "75px" }}
            >
              <line x1="15" y1="75" x2="185" y2="75" stroke={gold} strokeWidth="0.8" />
              <circle cx="15"  cy="75" r="1.2" fill={gold} fillOpacity="0.6" />
              <circle cx="185" cy="75" r="1.2" fill={gold} fillOpacity="0.6" />
              <circle cx="100" cy="75" r="2"   fill={gold} fillOpacity="0.8" />
            </motion.g>
          </svg>
        </div>

        {/* Subtle glow behind the scale */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.08, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(184,151,90,0.05) 0%, transparent 70%)", pointerEvents: "none" }}
        />

        {/* Hero Content */}
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 900, padding: "0 2rem" }}>
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(184,151,90,0.12)", border: "1px solid rgba(184,151,90,0.3)", borderRadius: 2, padding: "8px 20px", marginBottom: 32 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: gold }} />
            <span style={{ fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: gold }}>Est. 1994 · 30 Years of Excellence</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}
            style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(2.4rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.15, color: "#E8E2D5", marginBottom: 24 }}>
            Strategic Legal Solutions<br />
            <span style={{ color: gold, fontStyle: "italic" }}>Backed by 30+ Years</span><br />of Experience
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#9B8E7A", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.8, fontStyle: "italic" }}>
            India&apos;s premier legal practice spanning Criminal, Civil, Corporate, and Constitutional Law.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
            style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <motion.button whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(184,151,90,0.4)" }} whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("contact")}
              style={{ background: gold, color: "#0A0E1A", border: "none", cursor: "pointer", padding: "16px 36px", fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2, fontFamily: "'Georgia', serif" }}>
              Book Consultation
            </motion.button>
            <motion.button whileHover={{ scale: 1.04, borderColor: gold, color: gold }} whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("services")}
              style={{ background: "transparent", color: "#E8E2D5", border: "1px solid rgba(232,226,213,0.4)", cursor: "pointer", padding: "16px 36px", fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", borderRadius: 2, fontFamily: "'Georgia', serif", transition: "all 0.3s" }}>
              Explore Services
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
          style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.4 }}>
          <div style={{ width: 1, height: 60, background: `linear-gradient(to bottom, transparent, ${gold})` }} />
          <span style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: gold }}>Scroll</span>
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: navy, padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40 }}>
          {[{ value: "30", suffix: "+", label: "Years Experience" }, { value: "10000", suffix: "+", label: "Cases Handled" }, { value: "5", suffix: "", label: "Offices Across India" }, { value: "98", suffix: "%", label: "Client Satisfaction" }].map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div style={{ textAlign: "center", borderRight: i < 3 ? "1px solid rgba(184,151,90,0.15)" : "none", padding: "0 20px" }}>
                <div style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "3.5rem", fontWeight: 300, color: gold, lineHeight: 1 }}>
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <div style={{ fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(232,226,213,0.5)", marginTop: 12 }}>{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PRACTICE AREAS ── */}
      <section id="services" style={{ padding: "7rem 2rem", background: bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>Our Practice</div>
              <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: text, margin: "0 0 20px" }}>Areas of Legal Expertise</h2>
              <div style={{ width: 60, height: 1, background: gold, margin: "0 auto" }} />
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {practiceAreas.map((area, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -6, borderColor: gold }}
                  onClick={() => openPopup(area.title)}
                  style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 4, padding: "2.5rem 2rem", cursor: "pointer", transition: "border-color 0.3s" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(184,151,90,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                    <Icon d={icons[area.icon]} size={22} stroke={gold} />
                  </div>
                  <h3 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.2rem", fontWeight: 600, marginBottom: 12, color: text }}>{area.title}</h3>
                  <p style={{ fontSize: "0.9rem", lineHeight: 1.75, color: textMuted }}>{area.desc}</p>
                  <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, color: gold, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    <span>Get Consultation</span>
                    <Icon d={icons.arrow} size={14} stroke={gold} />
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

     {/* ── CONSULTATION POPUP MODAL ── */}
      <AnimatePresence>
        {selectedService && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closePopup}
              style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(6px)", zIndex: 200 }}
            />
            {/* Modal — fixed to viewport center */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 40 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{
                position: "fixed",
                top: "10%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 201,
                width: "min(600px, 92vw)",
                maxHeight: "85vh",
                overflowY: "auto",
                background: "#0D1120",
                border: "1px solid rgba(184,151,90,0.3)",
                borderRadius: 8,
                padding: "2.5rem",
              }}>

              {/* Close */}
              <button onClick={closePopup}
                style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(184,151,90,0.2)", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", color: gold, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
                ✕
              </button>

              {popupSent ? (
                /* Success */
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div style={{ fontSize: "3rem", marginBottom: 16 }}>⚖️</div>
                  <h3 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.6rem", color: "#E8E2D5", marginBottom: 12 }}>Request Received</h3>
                  <p style={{ color: "#9B8E7A", lineHeight: 1.8, marginBottom: 28 }}>
                    A senior <strong style={{ color: gold }}>{selectedService}</strong> lawyer will contact you within 24 hours.
                  </p>
                  <motion.button whileHover={{ scale: 1.04 }} onClick={closePopup}
                    style={{ background: gold, color: "#0A0E1A", border: "none", cursor: "pointer", padding: "12px 32px", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2 }}>
                    Close
                  </motion.button>
                </motion.div>
              ) : (
                /* Form */
                <>
                  <div style={{ marginBottom: "1.8rem" }}>
                    <div style={{ fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase", color: gold, marginBottom: 10 }}>Free Consultation</div>
                    <h3 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.6rem", fontWeight: 400, color: "#E8E2D5", marginBottom: 8 }}>{selectedService}</h3>
                    <p style={{ fontSize: "0.85rem", color: "#9B8E7A", lineHeight: 1.7 }}>Fill in your details and our legal team will reach out within 24 hours.</p>
                    <div style={{ width: 40, height: 1, background: gold, marginTop: 16 }} />
                  </div>

                  {/* Pre-filled area */}
                  <div style={{ background: "rgba(184,151,90,0.08)", border: "1px solid rgba(184,151,90,0.25)", borderRadius: 2, padding: "10px 14px", marginBottom: 18, display: "flex", alignItems: "center", gap: 10 }}>
                    <Icon d={icons[practiceAreas.find(a => a.title === selectedService)?.icon || "scale"]} size={16} stroke={gold} />
                    <span style={{ fontSize: "0.85rem", color: gold, fontStyle: "italic" }}>{selectedService}</span>
                  </div>

                  {/* Name + Phone */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                    {[
                      { field: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
                      { field: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210" },
                    ].map(({ field, label, type, placeholder }) => (
                      <div key={field}>
                        <label style={{ display: "block", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: gold, marginBottom: 7 }}>{label}</label>
                        <input type={type} placeholder={placeholder}
                          value={popupForm[field as keyof PopupFormData]}
                          onChange={e => setPopupForm(p => ({ ...p, [field]: e.target.value }))}
                          style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(184,151,90,0.2)", borderRadius: 2, padding: "11px 12px", fontSize: "0.88rem", color: "#E8E2D5", outline: "none", boxSizing: "border-box", fontFamily: "'Georgia', serif" }}
                          onFocus={e => e.target.style.borderColor = gold}
                          onBlur={e => e.target.style.borderColor = "rgba(184,151,90,0.2)"} />
                      </div>
                    ))}
                  </div>

                  {/* Email */}
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ display: "block", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: gold, marginBottom: 7 }}>Email Address</label>
                    <input type="email" placeholder="your@email.com" value={popupForm.email}
                      onChange={e => setPopupForm(p => ({ ...p, email: e.target.value }))}
                      style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(184,151,90,0.2)", borderRadius: 2, padding: "11px 12px", fontSize: "0.88rem", color: "#E8E2D5", outline: "none", boxSizing: "border-box", fontFamily: "'Georgia', serif" }}
                      onFocus={e => e.target.style.borderColor = gold}
                      onBlur={e => e.target.style.borderColor = "rgba(184,151,90,0.2)"} />
                  </div>

                  {/* Message */}
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: gold, marginBottom: 7 }}>Describe Your Matter</label>
                    <textarea rows={4} placeholder="Briefly describe your legal situation..."
                      value={popupForm.message}
                      onChange={e => setPopupForm(p => ({ ...p, message: e.target.value }))}
                      style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(184,151,90,0.2)", borderRadius: 2, padding: "11px 12px", fontSize: "0.88rem", color: "#E8E2D5", outline: "none", resize: "vertical", boxSizing: "border-box", fontFamily: "'Georgia', serif" }}
                      onFocus={e => e.target.style.borderColor = gold}
                      onBlur={e => e.target.style.borderColor = "rgba(184,151,90,0.2)"} />
                  </div>

                  <p style={{ fontSize: "0.75rem", color: "#9B8E7A", marginBottom: 18, lineHeight: 1.6 }}>
                    🔒 All information is strictly confidential and protected by attorney-client privilege.
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(184,151,90,0.3)" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handlePopupSubmit}
                    disabled={popupSending}
                    style={{ width: "100%", background: popupSending ? "rgba(184,151,90,0.5)" : gold, color: "#0A0E1A", border: "none", cursor: popupSending ? "not-allowed" : "pointer", padding: "15px", fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2, fontFamily: "'Georgia', serif" }}>
                    {popupSending ? "Sending..." : "Request Free Consultation →"}
                  </motion.button>

                  <div style={{ textAlign: "center", marginTop: 16 }}>
                    <p style={{ fontSize: "0.82rem", color: "#9B8E7A", marginBottom: 4 }}>Or call us directly:</p>
                    <a href="tel:+916363666979" style={{ color: gold, textDecoration: "none", fontSize: "1rem", fontFamily: "'Palatino Linotype', Palatino, serif" }}>
                      +91 6363666979
                    </a>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── WHY CHOOSE US ── */}
      <section id="about" style={{ padding: "7rem 2rem", background: darkMode ? "#0D1120" : "#F0EDE5" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "center" }}>
          <Reveal direction="right">
            <div>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>Why Choose Us</div>
              <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", fontWeight: 400, color: text, marginBottom: "2rem", lineHeight: 1.2 }}>
                A Legacy of Legal<br /><em style={{ color: gold }}>Excellence & Trust</em>
              </h2>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.9, color: textMuted, marginBottom: "2.5rem" }}>
                For three decades, Kamal & Co Advocates has been the trusted legal partner for thousands across India.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  { title: "30+ Years of Legal Excellence", desc: "Deep institutional knowledge across every domain of Indian law." },
                  { title: "Client-First Approach", desc: "Your interests are our primary mandate — always transparent." },
                  { title: "Elite Legal Team", desc: "Hand-picked lawyers with proven track records." },
                  { title: "Strategic Case Planning", desc: "Meticulous preparation and data-driven litigation strategy." },
                ].map((f, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ width: 32, height: 32, minWidth: 32, borderRadius: "50%", background: "rgba(184,151,90,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon d={icons.check} size={14} stroke={gold} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: 4, color: text }}>{f.title}</div>
                      <div style={{ fontSize: "0.85rem", color: textMuted, lineHeight: 1.7 }}>{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal direction="left">
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", top: -20, right: -20, bottom: 20, left: 20, border: "1px solid rgba(184,151,90,0.2)", borderRadius: 4 }} />
              <div style={{ background: navy, borderRadius: 4, padding: "3rem", position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: "5rem", fontFamily: "'Palatino Linotype', Palatino, serif", fontWeight: 300, color: gold, lineHeight: 1, marginBottom: 8 }}>
                  <AnimatedCounter target="30" suffix="+" />
                </div>
                <div style={{ fontSize: 14, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(232,226,213,0.5)", marginBottom: "2rem" }}>Years of Practice</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  {[["Supreme Court", "Appearances"], ["High Courts", "Across India"], ["Corporate", "Clients"], ["Pro Bono", "Cases Won"]].map(([a, b], i) => (
                    <div key={i} style={{ borderTop: "1px solid rgba(184,151,90,0.2)", paddingTop: 16 }}>
                      <div style={{ fontSize: "0.8rem", color: gold, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>{a}</div>
                      <div style={{ fontSize: "0.75rem", color: "rgba(232,226,213,0.4)", marginTop: 2 }}>{b}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section id="team" style={{ padding: "7rem 2rem", background: bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>Our People</div>
              <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: text }}>Meet Our Legal Experts</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 28 }}>
            {team.map((m, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -8 }} style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ height: 200, background: `linear-gradient(135deg, ${m.color}22, ${m.color}11)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                    <div style={{ width: 90, height: 90, borderRadius: "50%", background: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", fontFamily: "'Palatino Linotype', Palatino, serif", color: "#FFF", fontWeight: 300 }}>
                      {m.initials}
                    </div>
                    <div style={{ position: "absolute", bottom: 16, right: 16, background: "rgba(184,151,90,0.15)", border: "1px solid rgba(184,151,90,0.3)", borderRadius: 2, padding: "4px 10px", fontSize: 10, letterSpacing: "0.1em", color: gold, textTransform: "uppercase" }}>
                      {m.exp}
                    </div>
                  </div>
                  <div style={{ padding: "1.5rem" }}>
                    <h3 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.1rem", color: text, marginBottom: 4 }}>{m.name}</h3>
                    <div style={{ fontSize: 11, color: gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>{m.role}</div>
                    <div style={{ fontSize: "0.85rem", color: textMuted }}>{m.spec}</div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" style={{ padding: "7rem 2rem", background: navy }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>Client Stories</div>
              <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "#E8E2D5" }}>What Our Clients Say</h2>
            </div>
          </Reveal>
          <div style={{ position: "relative", minHeight: 260 }}>
            <AnimatePresence mode="wait">
              <motion.div key={activeTestimonial} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(184,151,90,0.2)", borderRadius: 4, padding: "3rem 3.5rem", textAlign: "center" }}>
                <p style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.1rem", lineHeight: 1.9, color: "#E8E2D5", fontStyle: "italic", marginBottom: 28 }}>
                  {`"${testimonials[activeTestimonial].text}"`}
                </p>
                <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 12 }}>
                  {[...Array(5)].map((_, si) => <span key={si} style={{ color: gold, fontSize: 16 }}>★</span>)}
                </div>
                <div style={{ fontWeight: 600, color: "#E8E2D5", fontSize: "0.95rem" }}>{testimonials[activeTestimonial].name}</div>
                <div style={{ fontSize: "0.8rem", color: "rgba(155,142,122,0.7)", marginTop: 4 }}>{testimonials[activeTestimonial].role}</div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 32 }}>
            {testimonials.map((_, i) => (
              <motion.button key={i} onClick={() => setActiveTestimonial(i)} whileHover={{ scale: 1.2 }}
                style={{ width: i === activeTestimonial ? 32 : 8, height: 8, borderRadius: 4, background: i === activeTestimonial ? gold : "rgba(184,151,90,0.3)", border: "none", cursor: "pointer", transition: "all 0.3s" }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG ── */}
      <section id="blog" style={{ padding: "7rem 2rem", background: bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>Legal Insights</div>
              <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: text }}>From Our Legal Desk</h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
            {blogPosts.map((post, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 4, overflow: "hidden", cursor: "pointer" }}>
                  <div style={{ height: 160, background: `linear-gradient(135deg, ${navy}, #0D2040)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon d={icons.scale} size={48} stroke="rgba(184,151,90,0.3)" />
                  </div>
                  <div style={{ padding: "1.8rem" }}>
                    <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: gold, marginBottom: 12 }}>{post.category} · {post.read}</div>
                    <h3 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.1rem", color: text, lineHeight: 1.4, marginBottom: 16 }}>{post.title}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, color: gold, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                      <span>Read Article</span><Icon d={icons.arrow} size={12} stroke={gold} />
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "7rem 2rem", background: "#060912", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(184,151,90,0.08) 0%, transparent 70%)" }} />
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 700, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 400, color: "#E8E2D5", marginBottom: 20, lineHeight: 1.15 }}>
              Need Legal <em style={{ color: gold }}>Assistance?</em>
            </h2>
            <p style={{ fontSize: "1rem", color: "rgba(155,142,122,0.8)", marginBottom: 40, lineHeight: 1.8 }}>Our experienced legal team is ready to assess your case and provide strategic counsel.</p>
            <motion.button whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(184,151,90,0.5)" }} onClick={() => scrollTo("contact")}
              style={{ background: gold, color: "#0A0E1A", border: "none", cursor: "pointer", padding: "16px 40px", fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2 }}>
              Schedule Consultation
            </motion.button>
          </Reveal>
        </div>
      </section>

      {/* ── OFFICES ── */}
      <section style={{ padding: "6rem 2rem", background: darkMode ? "#0D1120" : "#F0EDE5" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>Our Presence</div>
              <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: text }}>Offices Across India</h2>
            </div>
          </Reveal>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            {offices.map((city, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div whileHover={{ y: -4, borderColor: gold }}
                  style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 4, padding: "1.8rem 2.4rem", minWidth: 150, textAlign: "center", transition: "border-color 0.3s", cursor: "pointer" }}>
                  <div style={{ marginBottom: 12, opacity: 0.6 }}><Icon d={icons.map} size={24} stroke={gold} /></div>
                  <div style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.1rem", color: text, marginBottom: 6 }}>{city}</div>
                  <div style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: gold }}>Office</div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "7rem 2rem", background: bg }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>Get In Touch</div>
              <h2 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: text }}>Schedule a Consultation</h2>
            </div>
          </Reveal>
          {formSent ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              style={{ background: "rgba(184,151,90,0.1)", border: "1px solid rgba(184,151,90,0.3)", borderRadius: 4, padding: "4rem", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>⚖️</div>
              <h3 style={{ fontFamily: "'Palatino Linotype', Palatino, serif", fontSize: "1.5rem", color: text, marginBottom: 12 }}>Message Received</h3>
              <p style={{ color: textMuted, lineHeight: 1.8 }}>A senior lawyer will contact you within 24 hours.</p>
            </motion.div>
          ) : (
            <div style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 4, padding: "3rem" }}>
              {([{ field: "name", label: "Full Name", type: "text" }, { field: "email", label: "Email Address", type: "email" }, { field: "phone", label: "Phone Number", type: "tel" }] as const).map(({ field, label, type }) => (
                <div key={field} style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: gold, marginBottom: 8 }}>{label}</label>
                  <input type={type} value={formData[field]}
                    onChange={e => setFormData(p => ({ ...p, [field]: e.target.value }))}
                    style={inputStyle(cardBorder)}
                    onFocus={e => (e.target as HTMLInputElement).style.borderColor = gold}
                    onBlur={e => (e.target as HTMLInputElement).style.borderColor = cardBorder} />
                </div>
              ))}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: gold, marginBottom: 8 }}>Case Type</label>
                <select value={formData.caseType} onChange={e => setFormData(p => ({ ...p, caseType: e.target.value }))}
                  style={{ ...inputStyle(cardBorder), appearance: "none" }}>
                  <option value="">Select Case Type</option>
                  {practiceAreas.map(a => <option key={a.slug} value={a.title}>{a.title}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 28 }}>
                <label style={{ display: "block", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: gold, marginBottom: 8 }}>Message</label>
                <textarea value={formData.message} onChange={e => setFormData(p => ({ ...p, message: e.target.value }))} rows={5}
                  placeholder="Briefly describe your legal matter..."
                  style={{ ...inputStyle(cardBorder), resize: "vertical" }}
                  onFocus={e => e.target.style.borderColor = gold}
                  onBlur={e => e.target.style.borderColor = cardBorder} />
              </div>
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(184,151,90,0.3)" }} whileTap={{ scale: 0.97 }}
                onClick={handleContactSubmit}
                disabled={formSending}
                style={{ width: "100%", background: formSending ? "rgba(184,151,90,0.5)" : gold, color: "#0A0E1A", border: "none", cursor: formSending ? "not-allowed" : "pointer", padding: "16px", fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, borderRadius: 2, fontFamily: "'Georgia', serif" }}>
                {formSending ? "Sending..." : "Submit Consultation Request"}
              </motion.button>
            </div>
          )}
        </div>
      </section>

      <Footer isDark={darkMode} />

      {/* Floating WhatsApp */}
      <motion.a href="https://wa.me/916363666979" target="_blank" rel="noopener noreferrer"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        style={{ position: "fixed", bottom: 100, right: 28, width: 56, height: 56, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,0.4)", zIndex: 90, textDecoration: "none" }}>
        <Icon d={icons.whatsapp} size={26} stroke="#FFF" />
      </motion.a>

      {/* Back to top */}
      <motion.button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}
        style={{ position: "fixed", bottom: 28, right: 28, width: 48, height: 48, borderRadius: "50%", background: gold, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 90, boxShadow: "0 4px 20px rgba(184,151,90,0.3)" }}>
        <Icon d={icons.arrowUp} size={20} stroke="#0A0E1A" />
      </motion.button>

      <style>{`
        @media (max-width: 768px) { .desktop-nav { display: none !important; } .mobile-menu-btn { display: flex !important; } }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #060912; }
        ::-webkit-scrollbar-thumb { background: #B8975A; border-radius: 3px; }
      `}</style>
    </div>
  );
}