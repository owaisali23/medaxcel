/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";

const solutionTabs: Record<string, { subtitle: string; cards: { icon: React.ReactNode; title: string; desc: string }[] }> = {
  "Front Cycle": {
    subtitle: "Setting the foundation for clean claims right from patient intake.",
    cards: [
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" />
          </svg>
        ),
        title: "Patient Registration & Demographics",
        desc: "Accurate capture of patient information including demographics, insurance details, and referral data to prevent downstream billing errors.",
      },
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="16" y1="13" x2="8" y2="13" strokeLinecap="round" />
            <line x1="16" y1="17" x2="8" y2="17" strokeLinecap="round" />
            <polyline points="10 9 9 9 8 9" strokeLinecap="round" />
          </svg>
        ),
        title: "Insurance Eligibility Verification",
        desc: "Real-time verification of patient insurance coverage, benefits, co-pays, deductibles, and pre-authorization requirements before services are rendered.",
      },
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <path d="M9 7h6M9 11h6M9 15h4" strokeLinecap="round" />
            <path d="M16 17l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
        title: "Prior Authorization",
        desc: "Proactive management of prior authorizations and referrals to ensure services are approved and reimbursable before treatment begins.",
      },
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
        title: "Patient Financial Counseling",
        desc: "Transparent estimation of patient responsibility and setting up payment plans to improve collections and patient satisfaction.",
      },
    ],
  },
  "Mid Cycle": {
    subtitle: "Ensuring accurate coding and clean claim submission for maximum reimbursement.",
    cards: [
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />
          </svg>
        ),
        title: "Medical Coding (ICD-10 / CPT)",
        desc: "Certified coders assign accurate diagnosis and procedure codes to every encounter, reducing denials and audit risk across 40+ specialties.",
      },
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" strokeLinecap="round" />
          </svg>
        ),
        title: "Charge Capture & Entry",
        desc: "Systematic capture of all billable services with real-time scrubbing to catch errors before claims leave your practice.",
      },
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
        title: "Claims Scrubbing & Submission",
        desc: "Automated and manual scrubbing ensures every claim meets payer requirements before electronic submission, achieving a 98%+ first-pass rate.",
      },
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" strokeLinecap="round" />
          </svg>
        ),
        title: "Payment Posting",
        desc: "Accurate posting of EOBs and ERAs with immediate identification of underpayments, contractual adjustments, and balance discrepancies.",
      },
    ],
  },
  "End Cycle": {
    subtitle: "Recovering every dollar owed and closing the loop on your revenue cycle.",
    cards: [
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="9 22 9 12 15 12 15 22" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
        title: "Denial Management & Appeals",
        desc: "Rapid identification, root-cause analysis, and appeal of denied claims with trend tracking to prevent future denials.",
      },
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <line x1="12" y1="1" x2="12" y2="23" strokeLinecap="round" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" />
          </svg>
        ),
        title: "Accounts Receivable Follow-Up",
        desc: "Persistent follow-up on outstanding claims with payers to accelerate reimbursements and reduce your AR days below industry averages.",
      },
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" />
          </svg>
        ),
        title: "Patient Collections",
        desc: "Patient-friendly billing statements, online payment portals, and structured payment plans that improve collection rates while preserving relationships.",
      },
      {
        icon: (
          <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
            <path d="M18 20V10M12 20V4M6 20v-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
        title: "Reporting & Analytics",
        desc: "Transparent dashboards and custom reports giving you full visibility into your financial performance, KPIs, and billing trends.",
      },
    ],
  },
};

export default function MedAxcelLanding() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("Front Cycle");

  useEffect(() => setMounted(true), []);
  const activeData = solutionTabs[activeTab];


  return (
    <>
  {/* ── HEADER ── */}  
<header className="sticky top-0 z-50 flex items-start justify-between pt-6">
  <div className="flex-1" />
  <div className="bg-white/70  backdrop-blur-md rounded-l-2xl shadow-lg px-8 py-5 pr-14 flex items-center gap-10">

    {/* Logo */}
    <div className="flex items-center gap-2">
      <div className="flex flex-col leading-none">
        <span className="font-extrabold text-2xl tracking-tight">
          <span className="text-[#1a237e]">MED</span>
          <span className="text-[#1565c0]">AXCEL</span>
        </span>
        <span className="text-[10px] font-medium tracking-[3px] text-[#1565c0] mt-0.5 text-center">
          optimize
        </span>
      </div>
    </div>

    {/* Divider */}
    <div className="w-px h-8 bg-gray-200" />

    {/* Nav links */}
    <nav className="flex items-center gap-8">
      {["Home", "About Us", "Solutions", "Contact"].map((item) => (
        <a
          key={item}
          href="#"
          className="text-sm font-medium text-gray-700 hover:text-[#1565c0] transition-colors"
        >
          {item}
        </a>
      ))}
    </nav>
  </div> 
</header>

      {/* ── HERO ── */}
      <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-8 px-14 lg:px-20 pb-16">
        {/* LEFT */}
        <div
          className={`transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#e0faff] border border-[#00b4d8]/30 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#00b4d8] shadow-[0_0_0_3px_rgba(0,180,216,0.2)]" />
            <span className="text-[11px] font-bold tracking-widest text-[#00b4d8] uppercase">
              Experienced billers having successfully processed more than 1000 patients
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-black leading-[1.08] tracking-tight mb-5"
            style={{ fontSize: "clamp(2.6rem,4.5vw,3.8rem)", fontFamily: "'Manrope', sans-serif" }}
          >
            <span className="text-[#0d1b2a]">Maximize Your </span>
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg,#00b4d8,#0096c7)" }}
            >
              Revenue
            </span>
            <span className="text-[#00b4d8]">.</span>
            <br />
            <span className="text-[#0d1b2a]">Minimize Your </span>
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg,#7c3aed,#a78bfa)" }}
            >
              Hassle
            </span>
            <span className="text-[#7c3aed]">.</span>
          </h1>

          {/* Description */}
          <p className="text-base text-gray-500 leading-relaxed max-w-md mb-10">
            Medaxcel delivers end-to-end medical billing solutions that help healthcare
            providers focus on patient care while we optimize your revenue cycle
            management from start to finish.
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href="#"
              className="inline-flex items-center gap-3 text-white font-semibold rounded-full px-7 py-3.5 text-sm transition-all hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg,#00b4d8,#0096c7)",
                boxShadow: "0 4px 20px rgba(0,180,216,0.35)",
              }}
            >
              Free Consultation
              <span className="w-6 h-6 rounded-full bg-white/25 grid place-items-center text-xs">→</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 font-semibold rounded-full px-7 py-3.5 text-sm border-2 border-[#1a237e]/15 text-[#0d1b2a] hover:border-[#1565c0] hover:bg-[#1565c0]/5 transition-all"
            >
              Explore Solutions
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div
          className={`relative flex justify-center items-center transition-all duration-700 delay-150 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="relative w-full max-w-[520px]">
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80"
              alt="Medical billing"
              className="w-full rounded-2xl object-cover shadow-2xl"
              style={{ aspectRatio: "4/3" }}
            />
          </div>
        </div>
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@800;900&display=swap');
      `}</style>
     {/* ── ABOUT ── */}
    <section id="about" className="bg-[#f8f8f8] px-14 lg:px-20 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-[1200px] mx-auto">
            {/* Left Column */}
            <div>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "2.5px", color: "#00b4d8", textTransform: "uppercase", marginBottom: "14px" }}>
                About Medaxcel
              </p>

              <h2 className="mb-6 leading-[1.1]" style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 900, fontSize: "clamp(2rem,3.5vw,2.9rem)", letterSpacing: "-1px", color: "#0d1b2a" }}>
                Your Partner in{" "}
                <span style={{ backgroundImage: "linear-gradient(90deg,#00b4d8,#0096c7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Revenue Cycle Excellence
                </span>
              </h2>

              <p className="mb-5 leading-relaxed" style={{ fontSize: "1rem", color: "#4a5568", lineHeight: 1.75 }}>
                Medaxcel is a full-service medical billing company dedicated to maximizing revenue
                for healthcare providers of all sizes. With over a decade of expertise across 40+
                specialties, we combine cutting-edge technology with human expertise to streamline
                every aspect of your revenue cycle.
              </p>

              <p className="mb-10 leading-relaxed" style={{ fontSize: "1rem", color: "#4a5568", lineHeight: 1.75 }}>
                From solo practitioners to large multi-specialty groups, our team of certified coders,
                billing specialists, and AR analysts work tirelessly to reduce claim denials, accelerate
                reimbursements, and improve your bottom line — so you can focus entirely on patient care.
              </p>
             {/* ══════ STATS + OUR TEAM CARD ══════ */}
<div className="mt-10">

  {/* Stats row */}
  <div className="flex items-stretch">
    {[
      { value: "12+", label: "Years Experience",     color: "#00b4d8" },
      { value: "40+", label: "Specialties Covered",  color: "#00c9a7" },
      { value: "50+", label: "Years Combined Exp.",  color: "#7c3aed" },
    ].map((s, i) => (
      <div
        key={s.label}
        className="flex-1 flex flex-col gap-1 py-2"
        style={{
          paddingLeft:  i === 0 ? "0" : "32px",
          paddingRight: i === 2 ? "0" : "32px",
          borderLeft:   i > 0 ? "1.5px solid #d1dde8" : "none",
        }}
      >
        <span
          style={{
            fontFamily: "'Manrope', sans-serif",
            fontWeight: 900,
            fontSize: "2rem",
            color: s.color,
            letterSpacing: "-1px",
            lineHeight: 1,
          }}
        >
          {s.value}
        </span>
        <span style={{ fontSize: "0.85rem", color: "#6b7280", fontWeight: 400 }}>
          {s.label}
        </span>
      </div>
    ))}
  </div>

  {/* Our Team card */}
  <div
    className="rounded-2xl p-7 mt-8"
    style={{
      background: "#deeaf6",
      border: "1px solid #c8ddf0",
    }}
  >
    <p
      style={{
        fontFamily: "'Manrope', sans-serif",
        fontWeight: 800,
        fontSize: "1.05rem",
        color: "#0d1b2a",
        marginBottom: "10px",
      }}
    >
      Our Team
    </p>

    <p
      style={{
        fontSize: "0.92rem",
        color: "#4a5568",
        lineHeight: 1.65,
        marginBottom: "18px",
      }}
    >
      Get to know the experienced billing specialists behind Medaxcel&apos;s results-driven approach.
    </p>

    {/* ✅ FIXED LINK */}
    <a
      href="#"
      className="inline-flex items-center gap-2 font-semibold text-sm transition-colors hover:text-[#0096c7]"
      style={{ color: "#00b4d8", textDecoration: "none" }}
    >
      Meet the Team →
    </a>
  </div>

</div>
              
            </div>

            {/* Right Column — Feature Cards */}
            <div className="grid grid-cols-2 gap-5 pt-25">
              {[
                { title: "Precision-Driven", desc: "We meticulously code and submit claims to ensure maximum accuracy and minimal denials." },
                { title: "Client-Centric", desc: "Every practice is unique. We customize our billing strategies to fit your specialty and workflow." },
                { title: "Compliance First", desc: "Our services are fully HIPAA compliant, safeguarding patient data and your practice." },
                { title: "Transparent Reporting", desc: "Access real-time dashboards and analytics to monitor your revenue performance effortlessly." }
              ].map((card, idx) => (
                <div key={idx} className="rounded-2xl bg-white p-6 shadow-lg transition-transform hover:-translate-y-1">
                  <h3 style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: "1.1rem", color: "#0d1b2a", marginBottom: "0.4rem" }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: "0.88rem", color: "#4a5568", lineHeight: 1.6 }}>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
     {/* ══════════════ SOLUTIONS SECTION ══════════════ */}
        <section id="solutions" className="bg-[#f0f5fb] px-6 lg:px-20 py-24">
          <div className="max-w-[1100px] mx-auto">

            {/* Section header */}
            <div className="text-center mb-10">
              <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "3px", color: "#00b4d8", textTransform: "uppercase", marginBottom: "18px" }}>
                Our Solutions
              </p>
              <h2 style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 900, fontSize: "clamp(2.2rem,4vw,3.2rem)", letterSpacing: "-1px", color: "#0d1b2a", lineHeight: 1.1, marginBottom: "20px" }}>
                Complete Revenue Cycle <br />
                <span style={{ backgroundImage: "linear-gradient(90deg,#00b4d8,#7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Management
                </span>
              </h2>
              <p style={{ fontSize: "1rem", color: "#6b7280", maxWidth: "580px", margin: "0 auto", lineHeight: 1.75 }}>
                From patient intake to final payment, Medaxcel manages every stage of your revenue cycle with precision, compliance, and a relentless focus on maximizing collections.
              </p>
            </div>

            {/* Tab switcher */}
            <div className="flex justify-center mb-10">
              <div className="inline-flex items-center rounded-2xl p-1.5" style={{ background: "rgba(255,255,255,0.85)", border: "1px solid #dce8f5", boxShadow: "0 2px 12px rgba(26,35,126,0.07)" }}>
                {Object.keys(solutionTabs).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      padding: "10px 28px",
                      borderRadius: "12px",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      background: activeTab === tab ? "linear-gradient(135deg,#1e88e5,#1565c0)" : "transparent",
                      color: activeTab === tab ? "#ffffff" : "#6b7280",
                      boxShadow: activeTab === tab ? "0 4px 14px rgba(21,101,192,0.3)" : "none",
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab subtitle */}
            <p className="text-center mb-10" style={{ fontSize: "0.95rem", color: "#6b7280" }}>
              {activeData.subtitle}
            </p>

            {/* Cards grid */}
            <div key={activeTab} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {activeData.cards.map((card) => (
                <div
                  key={card.title}
                  className="card-fade rounded-2xl p-6 flex flex-col gap-4 transition-all hover:-translate-y-1 hover:shadow-lg"
                  style={{ background: "#ffffff", border: "1px solid #dce8f5", boxShadow: "0 2px 12px rgba(26,35,126,0.05)" }}
                >
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-2xl grid place-items-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg,#42a5f5,#1565c0)" }}
                  >
                    {card.icon}
                  </div>
                  <p style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: "0.97rem", color: "#0d1b2a", lineHeight: 1.35 }}>
                    {card.title}
                  </p>
                  <p style={{ fontSize: "0.85rem", color: "#6b7280", lineHeight: 1.7 }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>
        </>
  );
}


