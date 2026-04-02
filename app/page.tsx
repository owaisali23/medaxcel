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
        {/* ══════ 3-CARD ROW: Credentialing / Compliance / EHR ══════ */}
<div
  className="grid grid-cols-1 md:grid-cols-3 gap-5 px-14 lg:px-20 py-10"
  style={{ background: "#f0f5fb" }}
>
  {[
    {
      title: "Credentialing Services",
      desc: "Provider enrollment and credentialing with all major insurance networks to ensure uninterrupted billing.",
    },
    {
      title: "Compliance & Auditing",
      desc: "Regular internal audits, compliance training, and HIPAA-compliant processes to protect your practice.",
    },
    {
      title: "EHR/EMR Integration",
      desc: "Seamless integration with all major EHR/EMR systems for efficient data exchange and workflow automation.",
    },
  ].map((card) => (
    <div
      key={card.title}
      className="flex flex-col gap-4 rounded-2xl p-8 transition-all hover:-translate-y-1 hover:shadow-md"
      style={{
        background: "#ffffff",
        border: "1px solid #e2ecf5",
        boxShadow: "0 2px 12px rgba(26,35,126,0.05)",
      }}
    >
      <p
        style={{
          fontFamily: "'Manrope', sans-serif",
          fontWeight: 800,
          fontSize: "1.05rem",
          color: "#0d1b2a",
        }}
      >
        {card.title}
      </p>

      <p
        style={{
          fontSize: "0.92rem",
          color: "#4a5568",
          lineHeight: 1.7,
          flexGrow: 1,
        }}
      >
        {card.desc}
      </p>

      <button
        type="button"
        onClick={() => {}}
        className="inline-flex items-center gap-1 font-semibold text-sm w-fit transition-colors hover:text-[#0096c7]"
        style={{
          color: "#00b4d8",
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        Learn More →
      </button>
    </div>
  ))}
</div>
{/* ══════ IMPACT & RESULTS SECTION ══════ */}
<section
  id="impact"
  style={{ background: "#f0f5fb" }}
  className="px-14 lg:px-20 py-24"
>
  <div className="max-w-[1100px] mx-auto">

    {/* Header */}
    <div className="text-center mb-16">
      <p
        style={{
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "3px",
          color: "#00b4d8",
          textTransform: "uppercase",
          marginBottom: "18px",
        }}
      >
        Impact &amp; Results
      </p>

      <h2
        style={{
          fontFamily: "'Manrope', sans-serif",
          fontWeight: 900,
          fontSize: "clamp(2.2rem, 4vw, 3.4rem)",
          letterSpacing: "-1px",
          color: "#0d1b2a",
          lineHeight: 1.1,
          marginBottom: "20px",
        }}
      >
        Why Practitioners{" "}
        <span
          style={{
            backgroundImage: "linear-gradient(90deg,#00b4d8,#0096c7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Trust
        </span>
        <br />
        <span
          style={{
            backgroundImage: "linear-gradient(90deg,#00b4d8,#00c9a7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Medaxcel
        </span>
      </h2>

      <p
        style={{
          fontSize: "1rem",
          color: "#6b7280",
          maxWidth: "560px",
          margin: "0 auto",
          lineHeight: 1.75,
        }}
      >
        Our experienced staff brings more than a combined 50 years of expertise,
        helping healthcare providers transform their financial health. Here&apos;s
        the data that proves it.
      </p>
    </div>

    {/* 3 image cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {[
        {
          src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80",
          alt: "Doctor using phone",
          label: "Focus on care, not paperwork",
        },
        {
          src: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=80",
          alt: "Collaborative healthcare team",
          label: "Collaborative healthcare teams",
        },
        {
          src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
          alt: "Doctor smiling outdoors",
          label: "More time for patients",
        },
      ].map((img) => (
        <div
          key={img.label}
          className="relative overflow-hidden rounded-2xl group transition-transform hover:-translate-y-1"
          style={{
            aspectRatio: "4/3.2",
            boxShadow: "0 4px 24px rgba(26,35,126,0.10)",
          }}
        >
          {/* Photo */}
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ display: "block" }}
          />

          {/* Dark gradient overlay at bottom */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(10,20,40,0.72) 0%, rgba(10,20,40,0.18) 45%, transparent 100%)",
            }}
          />

          {/* Label */}
          <p
            className="absolute bottom-0 left-0 right-0 px-5 py-4"
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 700,
              fontSize: "0.95rem",
              color: "#ffffff",
              lineHeight: 1.3,
            }}
          >
            {img.label}
          </p>
        </div>
      ))}
    </div>

  </div>
</section>
{/* ══════ STATS CARDS + INDUSTRY BANNER ══════ */}
<section style={{ background: "#f0f5fb" }} className="px-14 lg:px-20 pb-24">
  <div className="max-w-[1100px] mx-auto">

    {/* ── 4 metric cards ── */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
      {[
        {
          gradient: "linear-gradient(135deg,#42a5f5,#1565c0)",
          icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23" strokeLinecap="round" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" />
            </svg>
          ),
          value: "30–40%",
          valueColor: "#00b4d8",
          title: "Revenue Increase",
          desc: "Average revenue boost practitioners see after outsourcing medical billing.",
        },
        {
          gradient: "linear-gradient(135deg,#26d0a0,#00897b)",
          icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" strokeLinecap="round" />
            </svg>
          ),
          value: "50%",
          valueColor: "#00c9a7",
          title: "Fewer Claim Denials",
          desc: "Practices experience up to 50% reduction in claim denials with professional billing services.",
        },
        {
          gradient: "linear-gradient(135deg,#ab69f8,#7c3aed)",
          icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" strokeLinecap="round" />
            </svg>
          ),
          value: "35%",
          valueColor: "#7c3aed",
          title: "Faster Collections",
          desc: "Average reduction in accounts receivable days, improving cash flow significantly.",
        },
        {
          gradient: "linear-gradient(135deg,#26c6da,#0097a7)",
          icon: (
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="16" y1="13" x2="8" y2="13" strokeLinecap="round" />
              <line x1="16" y1="17" x2="8" y2="17" strokeLinecap="round" />
            </svg>
          ),
          value: "98.5%",
          valueColor: "#00b4d8",
          title: "First-Pass Approval",
          desc: "Medaxcel clients average 98.5% clean claim rate on first submission.",
        },
      ].map((card) => (
        <div
          key={card.title}
          className="relative overflow-hidden rounded-2xl p-6 flex flex-col gap-3"
          style={{
            background: "#ffffff",
            border: "1px solid #e2ecf5",
            boxShadow: "0 2px 16px rgba(26,35,126,0.06)",
          }}
        >
          {/* Faint circle decoration top-right */}
          <div
            className="absolute -top-6 -right-6 w-28 h-28 rounded-full"
            style={{ background: "rgba(200,220,240,0.35)" }}
          />
          <div
            className="absolute -top-2 right-4 w-16 h-16 rounded-full"
            style={{ background: "rgba(200,220,240,0.25)" }}
          />

          {/* Icon */}
          <div
            className="w-12 h-12 rounded-xl grid place-items-center flex-shrink-0 relative z-10"
            style={{ background: card.gradient }}
          >
            {card.icon}
          </div>

          {/* Value */}
          <p
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 900,
              fontSize: "2rem",
              color: card.valueColor,
              letterSpacing: "-1px",
              lineHeight: 1,
              marginTop: "6px",
            }}
          >
            {card.value}
          </p>

          {/* Title */}
          <p
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 800,
              fontSize: "0.95rem",
              color: "#0d1b2a",
            }}
          >
            {card.title}
          </p>

          {/* Desc */}
          <p style={{ fontSize: "0.83rem", color: "#6b7280", lineHeight: 1.65 }}>
            {card.desc}
          </p>
        </div>
      ))}
    </div>

    {/* ── Industry Statistics Banner ── */}
    <div
      className="rounded-3xl px-10 py-14"
      style={{
        background: "linear-gradient(120deg, #42c8d8 0%, #38bea8 25%, #6a8fef 60%, #9b6eea 100%)",
      }}
    >
      {/* Banner heading */}
      <h3
        className="text-center mb-12"
        style={{
          fontFamily: "'Manrope', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)",
          color: "#ffffff",
          letterSpacing: "-0.5px",
          lineHeight: 1.2,
        }}
      >
        Industry Statistics That Show Why Outsourcing Matters
      </h3>

      {/* 4 stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { value: "80%",   desc: "of medical bills contain errors when handled in-house" },
          { value: "60%",   desc: "of returned claims are never resubmitted without professional billing" },
          { value: "$125B", desc: "lost annually by providers due to billing inefficiencies" },
          { value: "90%",   desc: "of claim denials are preventable with proper processes" },
        ].map((stat) => (
          <div key={stat.value} className="flex flex-col items-center text-center gap-3">
            <p
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                color: "#ffffff",
                letterSpacing: "-1px",
                lineHeight: 1,
              }}
            >
              {stat.value}
            </p>
            <p
              style={{
                fontSize: "0.85rem",
                color: "rgba(255,255,255,0.82)",
                lineHeight: 1.6,
                maxWidth: "180px",
              }}
            >
              {stat.desc}
            </p>
          </div>
        ))}
      </div>
    </div>

  </div>
</section>
{/* ══════ GET IN TOUCH / CONTACT SECTION ══════ */}
<section id="contact" style={{ background: "#f0f5fb" }} className="px-14 lg:px-20 py-24">
  <div className="max-w-[1100px] mx-auto">

    {/* Header */}
    <div className="text-center mb-16">
      <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "3px", color: "#00b4d8", textTransform: "uppercase", marginBottom: "18px" }}>
        Get In Touch
      </p>
      <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 900, fontSize: "clamp(2.2rem,4vw,3.2rem)", letterSpacing: "-1px", color: "#0d1b2a", lineHeight: 1.1, marginBottom: "20px" }}>
        Ready to{" "}
        <span style={{ backgroundImage: "linear-gradient(90deg,#00b4d8,#0096c7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
          Boost Your
        </span>
        <br />
        <span style={{ backgroundImage: "linear-gradient(90deg,#00b4d8,#00c9a7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
          Revenue?
        </span>
      </h2>
      <p style={{ fontSize: "1rem", color: "#6b7280", maxWidth: "560px", margin: "0 auto", lineHeight: 1.75 }}>
        Schedule a free consultation with our billing experts. We&apos;ll analyze your current revenue
        cycle and show you exactly how much you&apos;re leaving on the table.
      </p>
    </div>

    {/* Two-column layout */}
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-8 items-start">

      {/* ── LEFT col ── */}
      <div className="flex flex-col gap-6">

        {/* Contact items */}
        {[
          {
            label: "CALL US",
            main: "+1 945 342 9807",
            sub: "Mon–Fri, 8am–7pm EST",
            icon: (
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#00b4d8" strokeWidth="1.8">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ),
          },
          {
            label: "EMAIL US",
            main: "info@medaxcel.com",
            sub: null,
            icon: (
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#00b4d8" strokeWidth="1.8">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="22,6 12,13 2,6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ),
          },
          {
            label: "OUR OFFICE",
            main: "5900 Balcones Drive #4355",
            sub: "Austin Texas, USA 78731",
            icon: (
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#00b4d8" strokeWidth="1.8">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            ),
          },
        ].map((item) => (
          <div key={item.label} className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl grid place-items-center flex-shrink-0" style={{ background: "rgba(0,180,216,0.10)" }}>
              {item.icon}
            </div>
            <div>
              <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "2px", color: "#9ca3af", textTransform: "uppercase", marginBottom: "3px" }}>
                {item.label}
              </p>
              <p style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: "0.97rem", color: "#0d1b2a" }}>
                {item.main}
              </p>
              {item.sub && (
                <p style={{ fontSize: "0.82rem", color: "#6b7280", marginTop: "2px" }}>{item.sub}</p>
              )}
            </div>
          </div>
        ))}

        {/* Free Revenue Audit card */}
        <div className="rounded-2xl p-6 mt-2" style={{ background: "rgba(255,255,255,0.75)", border: "1px solid #d6e8f3" }}>
          <p style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: "1rem", color: "#0d1b2a", marginBottom: "10px" }}>
            Free Revenue Audit
          </p>
          <p style={{ fontSize: "0.87rem", color: "#4a5568", lineHeight: 1.65, marginBottom: "16px" }}>
            Get a complimentary 30-minute revenue cycle assessment with one of our certified billing
            specialists. No obligation, just insights.
          </p>
          <div className="flex flex-col gap-2.5">
            {["Identify revenue leaks", "Benchmark your denial rate", "Customized improvement plan"].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="rgba(0,180,216,0.12)" />
                  <path d="M8 12l3 3 5-5" stroke="#00b4d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span style={{ fontSize: "0.87rem", color: "#374151" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT col — form card ── */}
      <div className="rounded-2xl p-8" style={{ background: "#ffffff", border: "1px solid #dce8f5", boxShadow: "0 4px 24px rgba(26,35,126,0.07)" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">

          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}>
              Full Name <span style={{ color: "#00b4d8" }}>*</span>
            </label>
            <input
              type="text"
              placeholder="Dr. Jane Smith"
              style={{
                padding: "11px 14px",
                borderRadius: "10px",
                border: "1.5px solid #dce8f5",
                fontSize: "0.9rem",
                color: "#0d1b2a",
                outline: "none",
                background: "#f8fbff",
                fontFamily: "'DM Sans', sans-serif",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#00b4d8")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#dce8f5")}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}>
              Email Address <span style={{ color: "#00b4d8" }}>*</span>
            </label>
            <input
              type="email"
              placeholder="jane@clinic.com"
              style={{
                padding: "11px 14px",
                borderRadius: "10px",
                border: "1.5px solid #dce8f5",
                fontSize: "0.9rem",
                color: "#0d1b2a",
                outline: "none",
                background: "#f8fbff",
                fontFamily: "'DM Sans', sans-serif",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#00b4d8")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#dce8f5")}
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}>
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+1 (555) 000-0000"
              style={{
                padding: "11px 14px",
                borderRadius: "10px",
                border: "1.5px solid #dce8f5",
                fontSize: "0.9rem",
                color: "#0d1b2a",
                outline: "none",
                background: "#f8fbff",
                fontFamily: "'DM Sans', sans-serif",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#00b4d8")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#dce8f5")}
            />
          </div>

          {/* Practice / Specialty */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}>
              Practice / Specialty
            </label>
            <input
              type="text"
              placeholder="Family Medicine, 3 Providers"
              style={{
                padding: "11px 14px",
                borderRadius: "10px",
                border: "1.5px solid #dce8f5",
                fontSize: "0.9rem",
                color: "#0d1b2a",
                outline: "none",
                background: "#f8fbff",
                fontFamily: "'DM Sans', sans-serif",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#00b4d8")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#dce8f5")}
            />
          </div>
        </div>

        {/* Textarea */}
        <div className="flex flex-col gap-1.5 mb-6">
          <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "#374151" }}>
            Tell Us About Your Needs
          </label>
          <textarea
            placeholder="Describe your current billing challenges or what you're looking to improve..."
            rows={4}
            style={{
              padding: "11px 14px",
              borderRadius: "10px",
              border: "1.5px solid #dce8f5",
              fontSize: "0.9rem",
              color: "#0d1b2a",
              outline: "none",
              background: "#f8fbff",
              fontFamily: "'DM Sans', sans-serif",
              resize: "vertical",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "#00b4d8")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#dce8f5")}
          />
        </div>

        {/* Submit button */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 rounded-xl py-4 font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
          style={{
            background: "linear-gradient(90deg,#1e88e5,#00c9a7)",
            fontSize: "1rem",
            fontFamily: "'Manrope', sans-serif",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(0,180,216,0.3)",
          }}
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
            <line x1="22" y1="2" x2="11" y2="13" strokeLinecap="round" strokeLinejoin="round" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" fill="white" />
          </svg>
          Get My Free Consultation
        </button>

        {/* HIPAA note */}
        <p className="text-center mt-4" style={{ fontSize: "0.8rem", color: "#9ca3af" }}>
          🔒 Your information is 100% confidential and HIPAA secure.
        </p>
      </div>

    </div>
  </div>
</section>
        </>
  );
}


