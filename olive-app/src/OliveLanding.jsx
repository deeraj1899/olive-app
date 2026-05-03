import React, { useState, useEffect } from "react";
import { Check, X, ChevronDown, Star, Apple, Play, ArrowRight } from "lucide-react";

const PRODUCT_CARDS = [
  {
    name: "Fig and Olive Crackers",
    reviewer: "Lesley Shaw",
    score: 46,
    scoreColor: "#e07020",
    scoreBg: "#fff3e8",
    comment: "This product's low score mainly comes from processed sugars like honey and brown sugar which can impact health.",
  },
  {
    name: "Organic Almond Butter",
    reviewer: "Dr. Maya Chen",
    score: 91,
    scoreColor: "#1a7a4a",
    scoreBg: "#e8f7ef",
    comment: "A clean, single-ingredient product with no additives, seed oils, or hidden sugars.",
  },
];

function PhoneMockup({ card }) {
  return (
    <div style={{
      width: 280,
      background: "#fff",
      borderRadius: 40,
      boxShadow: "0 24px 80px rgba(45,59,29,0.15), 0 4px 12px rgba(45,59,29,0.05)",
      overflow: "hidden",
      border: "10px solid #2D3B1D",
      position: "relative",
      fontFamily: "'Inter', sans-serif",
    }}>
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 120, height: 28, background: "#2D3B1D", borderRadius: "0 0 20px 20px", zIndex: 10 }} />
      <div style={{ background: "#F7FBF7", minHeight: 540, paddingTop: 36 }}>
        <div style={{ margin: "12px", borderRadius: 16, background: "linear-gradient(135deg, #e8f4f0 0%, #d4ece3 100%)", height: 140, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>🥫</div>
        <div style={{ padding: "16px" }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: "#2D3B1D" }}>{card.name}</p>
          <p style={{ margin: "4px 0 12px", fontSize: 13, color: "#666", fontWeight: 500 }}>{card.reviewer}</p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: card.scoreBg, borderRadius: 20, padding: "6px 12px", marginBottom: 16 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: card.scoreColor }} />
            <span style={{ fontWeight: 800, fontSize: 15, color: card.scoreColor }}>{card.score}/100</span>
          </div>
          <div style={{ background: "#fff", borderRadius: 12, padding: "12px 16px", border: "1px solid #eef2ee", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#2D3B1D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>🫒</div>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#2D3B1D" }}>Oliver Says:</span>
            </div>
            <p style={{ margin: 0, fontSize: 12, color: "#555", lineHeight: 1.5 }}>"{card.comment}"</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const FAQ = [
  { q: "What is the Food Scanner App and how does it work?", a: "Olive is a food scanner app that lets you scan product barcodes to instantly analyze ingredients. It cross-references an extensive database of over 1 million products, reviewed by registered holistic health experts, to flag harmful additives and provide a health score out of 100." },
  { q: "How does Olive ensure the accuracy of the Food Scanner App?", a: "Our database is continuously updated and reviewed by registered holistic health experts. We cross-reference multiple data sources and lab-testing results to ensure the highest accuracy for every product scan." },
  { q: "Which products can I scan with the Food Scanner App?", a: "You can scan virtually any packaged food product with a barcode. Our database covers over 1 million products and is growing daily. If a product isn't found, you can submit it for review." },
  { q: "Can the Food Scanner App be customized to my family's needs?", a: "Absolutely. You can customize your family's profile to alert you for specific allergens like dairy, gluten, or nuts, and set dietary preferences for personalized recommendations." },
  { q: "Is my data secure when I use the Olive?", a: "Yes, we take data privacy very seriously. Your personal information and scan history are encrypted and never shared with third parties. We are 100% independent and never monetize through brand deals or ads." },
  { q: "When will the Android version of the Food Scanner App be available?", a: "We are actively working on the Android version. Sign up for our newsletter to be the first to know when it launches." }
];

function Accordion({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(45,59,29,0.1)", padding: "20px 0" }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", cursor: "pointer", textAlign: "left", fontSize: 18, fontWeight: 600, color: "#2D3B1D", fontFamily: "'Inter', sans-serif" }}>
        {item.q}
        <ChevronDown style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "0.2s" }} />
      </button>
      {open && <p style={{ marginTop: 12, fontSize: 15, color: "#445544", lineHeight: 1.6 }}>{item.a}</p>}
    </div>
  );
}

export default function OliveLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    const timer = setInterval(() => setActiveCard((c) => (c + 1) % PRODUCT_CARDS.length), 4000);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(timer);
    };
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", padding: "24px 24px 0 24px", minHeight: "100vh", color: "#386641" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .hero-text { animation: fadeInUp 0.8s ease forwards; }
        .btn-primary { background: #386641; color: #fff; border: none; border-radius: 9999px; padding: 12px 24px; font-size: 14px; font-weight: 500; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: background 0.2s, transform 0.1s; font-family: 'DM Sans', sans-serif; }
        .btn-primary:hover { background: #2d5535; transform: translateY(-1px); }
        .btn-secondary { background: #fff; color: #386641; border: 1px solid #e5e7eb; border-radius: 9999px; padding: 12px 24px; font-size: 14px; font-weight: 500; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: background 0.2s; font-family: 'DM Sans', sans-serif; }
        .btn-secondary:hover { background: #f9fafb; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-15px); } }
        .nav-link { font-weight: 500; color: rgb(82, 82, 91); text-decoration: none; font-size: 14px; transition: color 0.2s; cursor: pointer; font-family: 'Inter', sans-serif; }
        .nav-link:hover { color: rgb(56,102,65); }
        .card-hover { transition: all 0.3s; }
        .card-hover:hover { transform: translateY(-5px); box-shadow: 0 12px 30px rgba(56,102,65,0.08); }
        .heading-font { font-family: 'Outfit', sans-serif; }
      `}</style>

      {/* TOP CONTAINER (NAVBAR + HERO) */}
      <div style={{ background: "#F7FBF7", borderRadius: 40, overflow: "hidden", border: "1px solid rgba(45,59,29,0.03)" }}>
        {/* NAVBAR */}
        <nav style={{ position: "sticky", top: 0, zIndex: 100, padding: "0 48px", height: 80, display: "flex", alignItems: "center" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", cursor: "pointer", flex: 1 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="120" height="32" viewBox="0 0 235 43" fill="none" style={{ display: "block" }}>
                <path d="M51.3794 22.8744C50.7456 22.6747 46.7038 24.7708 46.4888 25.6298C46.2737 26.4887 54.0113 42.1087 54.7547 42.4371C55.498 42.7654 58.468 42.7291 58.8188 42.4371C59.1695 42.145 67.2049 26.4956 66.9432 25.6298C66.6816 24.7638 62.7917 21.8492 61.5307 22.8744C60.2698 23.8996 56.4767 33.0691 56.4767 33.0691C56.4767 33.0691 52.0133 23.0741 51.3794 22.8744Z" fill="#386641"></path>
                <path fillRule="evenodd" clipRule="evenodd" d="M75.784 34.6549C74.9453 34.6396 74.1819 34.6257 73.5794 34.6257C73.5794 35.1707 73.8896 36.1295 76.0495 36.551C77.4942 36.8329 79.4763 36.2989 80.783 35.947C81.4298 35.7728 81.9112 35.643 82.0796 35.6792C82.5881 35.7881 84.9857 38.8758 84.1137 40.5468C83.2419 42.2178 73.325 44.361 69.4745 40.1109C65.624 35.8608 65.5514 30.4845 68.1668 26.852C70.7824 23.2194 73.979 22.7109 76.3402 22.7109C78.7012 22.7109 81.6239 23.0979 84.1137 26.2344C86.6036 29.3712 84.4095 34.1559 83.4599 34.4078C82.0959 34.7696 78.5345 34.7049 75.784 34.6549ZM73.5793 31.1021C73.7851 30.2787 74.6744 28.7733 76.558 28.632C78.9653 28.4514 78.709 30.1096 78.5748 30.9787C78.5681 31.0219 78.5616 31.0632 78.5559 31.1021H73.5793Z" fill="#386641"></path>
                <path d="M32.4408 13.3464C32.0595 12.6154 26.9215 13.2964 26.636 13.7735C26.3506 14.2505 27.3026 41.5301 27.4797 41.8046C27.657 42.079 37.0964 42.036 37.3851 41.8046C37.6739 41.5731 37.7469 36.9571 37.3851 36.5275C37.0234 36.0979 32.8783 36.1003 32.8783 36.1003C32.8783 36.1003 32.8219 14.0773 32.4408 13.3464Z" fill="#386641"></path>
                <path d="M44.7833 23.9464C43.9394 23.3245 39.7642 23.1024 38.9202 23.9464C38.0763 24.7903 38.3872 40.6473 38.9202 41.58C39.4532 42.5128 43.9394 42.2907 44.7833 41.58C45.6273 40.8693 45.6273 24.5682 44.7833 23.9464Z" fill="#386641"></path>
                <path d="M44.7833 14.607C43.9394 13.9851 39.7642 13.7631 38.9202 14.607C38.0763 15.4508 38.3872 19.8595 38.9202 20.7923C39.4532 21.725 43.9394 21.503 44.7833 20.7923C45.6273 20.0816 45.6273 15.2288 44.7833 14.607Z" fill="#386641"></path>
                <path d="M25.1663 27.0132C25.1663 35.8274 22.081 42.9728 12.5992 42.9728C3.1175 42.9728 0.0322266 35.8274 0.0322266 27.0132C0.0322266 18.1991 7.69597 12.3589 12.5992 12.3589C17.5025 12.3589 25.1663 18.1991 25.1663 27.0132Z" fill="#84A34F"></path>
                <path d="M22.2615 1.75041C21.7345 0.808721 17.9008 0.622276 15.7399 1.7504C13.5792 2.87853 12.5756 5.55323 12.7304 7.92803C13.9888 8.30191 15.5759 8.67554 18.2322 7.56102C20.8882 6.44651 22.6101 3.11565 22.2615 1.75041Z" fill="#84A34F"></path>
              </svg>
            </div>
            <div style={{ display: "flex", gap: 8, flex: 2, justifyContent: "center", alignItems: "center" }}>
              {[
                { l: "Olive Health", d: false },
                { l: "Solutions", d: true },
                { l: "Features", d: false },
                { l: "Pricing", d: false },
                { l: "Blog", d: true },
                { l: "Restaurants", d: false },
                { l: "Food", d: true }
              ].map(item => (
                <span key={item.l} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 500, cursor: "pointer", padding: "8px 16px", borderRadius: 8, color: "#386641" }} className="nav-link">
                  {item.l}
                  {item.d && <ChevronDown size={14} />}
                </span>
              ))}
            </div>
            <div style={{ flex: 1, display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 24 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#386641", cursor: "pointer" }}>Sign in</span>
              <button className="btn-primary" style={{ padding: "10px 24px", fontSize: 14, borderRadius: 9999, background: "#386641", color: "#fff", fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                Get Olive <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </nav>

        {/* HERO */}
        <section style={{ padding: "80px 48px 0", textAlign: "center", position: "relative" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "#fff", padding: "6px 20px 6px 6px", borderRadius: 9999, marginBottom: 32, border: "1px solid rgba(45,59,29,0.05)", boxShadow: "0 4px 12px rgba(45,59,29,0.03)" }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                {["https://i.pravatar.cc/100?img=12", "https://i.pravatar.cc/100?img=13", "https://i.pravatar.cc/100?img=14", "https://i.pravatar.cc/100?img=15"].map((src, i) => (
                  <img key={i} src={src} alt="user" style={{ width: 28, height: 28, borderRadius: "50%", border: "2px solid #fff", marginLeft: i === 0 ? 0 : -10, zIndex: 4 - i, objectFit: "cover" }} />
                ))}
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#386641" }}>3k+ Trusted by thousands of healthy families</span>
            </div>
            <h1 className="heading-font" style={{ fontSize: "clamp(48px, 8vw, 110px)", fontWeight: 600, letterSpacing: "-0.025em", color: "#386641", lineHeight: 1.05, marginBottom: 32 }}>
              The Safest Way to Shop for Groceries
            </h1>
            <p style={{ fontSize: "clamp(18px, 2vw, 24px)", color: "rgba(31,31,31,0.6)", maxWidth: 600, margin: "0 auto 48px", lineHeight: 1.5, fontWeight: 500 }}>
              Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your Family's Diet and Get Expert-Backed Food Insights
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 80 }}>
              <button className="btn-primary" style={{ padding: "16px 36px", fontSize: 16, borderRadius: 9999, background: "#386641", color: "#fff", display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 600 }}>
                <Apple size={20} /> Download for iOS
              </button>
            </div>

            <div style={{ display: "flex", justifyContent: "center", position: "relative", width: "100%", maxWidth: 1000, margin: "0 auto" }}>
              <div style={{ zIndex: 1 }}>
                <PhoneMockup card={PRODUCT_CARDS[activeCard]} />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* THREE STEPS */}
      <section style={{ background: "#fff", color: "#386641", padding: "100px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, marginBottom: 60, color: "#386641" }}>How the Olive Food Scanner App Works</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40, textAlign: "left" }}>
            {[
              { t: "Scan & Detect", d: "When you open Olive simply scan the barcode to instantly detect product ingredients. Olive's intuitive design means busy parents can quickly see which items contain harmful substances." },
              { t: "Data Analysis & Validation", d: "After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert guidelines, Olive filters out potentially dangerous ingredients." },
              { t: "Actionable Insights & Recommendations", d: "Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations." }
            ].map((s, i) => (
              <div key={i} style={{ background: "#F5FAF6", border: "1px solid rgba(0,0,0,0.05)", padding: "40px 30px", borderRadius: 24, boxShadow: "inset 2px 4px 16px 0px rgba(0,0,0,0.02)" }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "rgb(31,41,55)" }}>{s.t}</h3>
                <div style={{ width: "100%", height: 200, background: "#E8F0EA", borderRadius: 16, marginBottom: 24 }}></div>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(31,31,31,0.6)", fontFamily: "'DM Sans', sans-serif" }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HEALTH BENEFITS */}
      <section style={{ background: "#1F3824", color: "#fff", padding: "120px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 60 }}>
            <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, maxWidth: 500 }}>Health Benefits of Using Olive</h2>
            <div style={{ maxWidth: 400 }}>
              <p style={{ fontSize: 18, color: "#D4E8D8", marginBottom: 24, lineHeight: 1.6 }}>Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health.</p>
              <button className="btn-primary" style={{ padding: "12px 24px", fontSize: 15, borderRadius: 9999, background: "#fff", color: "#1F3824", fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}><Apple size={18} /> Download for iOS</button>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 30 }}>
            <div className="card-hover" style={{ background: "#2A4530", borderRadius: 32, padding: 40, border: "1px solid rgba(255,255,255,0.1)" }}>
              <h4 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Achieve Nutritional Clarity</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  "Olive breaks down every ingredient into clear, actionable information.",
                  "Olive scores products out of 100 based on additives, seedoils, processing level, and detected toxins.",
                  "Our ranking system is designed by registered holistic health experts."
                ].map((li, i) => <li key={i} style={{ display: "flex", gap: 12, fontSize: 16, color: "#D4E8D8", lineHeight: 1.5 }}><div style={{ marginTop: 2, color: "#fff" }}><Check size={20} /></div> {li}</li>)}
              </ul>
            </div>
            <div className="card-hover" style={{ background: "#FFF0F0", color: "#2D3B1D", borderRadius: 32, padding: 40 }}>
              <h4 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Proactive Ingredient Filtering</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  "Olive flags harmful additives and controversial ingredients before they become mainstream concerns.",
                  "Keeps you ahead of potential food safety concerns.",
                  "Gives busy parents the confidence to make safer food choices every time."
                ].map((li, i) => <li key={i} style={{ display: "flex", gap: 12, fontSize: 16, color: "#445544", lineHeight: 1.5 }}><div style={{ marginTop: 2, color: "#e07020" }}><Check size={20} /></div> {li}</li>)}
              </ul>
            </div>
            <div className="card-hover" style={{ background: "#2A4530", borderRadius: 32, padding: 40, border: "1px solid rgba(255,255,255,0.1)" }}>
              <h4 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Real Health Outcomes</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  "Empowers parents to feel more in control of their family's health.",
                  "Delivers personalized suggestions for healthier food choices.",
                  "Promotes long-term well-being through informed, balanced decisions."
                ].map((li, i) => <li key={i} style={{ display: "flex", gap: 12, fontSize: 16, color: "#D4E8D8", lineHeight: 1.5 }}><div style={{ marginTop: 2, color: "#fff" }}><Check size={20} /></div> {li}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: "#F7FBF7", padding: "100px 40px", color: "#1F3824" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, marginBottom: 16, color: "#1F3824" }}>Real Mothers<br/>Real Results</h2>
          <p style={{ fontSize: 14, color: "rgba(31,56,36,0.6)", maxWidth: 600, margin: "0 auto 60px", fontFamily: "'DM Sans', sans-serif" }}>Join thousands of satisfied parents who trust Olive to help them make healthier choices for their families.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 30 }}>
            {[
              { n: "Megan L.", t: "Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry." },
              { n: "Tina B.", t: "Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy." },
              { n: "Lila M.", t: "After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly." }
            ].map((t, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 24, padding: 40, textAlign: "left", boxShadow: "0 10px 40px rgba(0,0,0,0.03)" }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {[1,2,3,4,5].map(s => <Star key={s} size={18} fill="#fbbf24" color="#fbbf24" />)}
                </div>
                <p style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 24, fontWeight: 400 }}>{t.t}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#E8F0EA" }} />
                  <span style={{ fontWeight: 600 }}>{t.n}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section style={{ padding: "120px 40px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", background: "#386641", borderRadius: 48, padding: "80px 48px", color: "#fff" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, marginBottom: 32 }}>Olive Food Scanner App vs. The Rest</h2>
            <button className="btn-primary" style={{ padding: "14px 32px", fontSize: 16, borderRadius: 9999, background: "#fff", color: "#386641", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 8 }}><Apple size={18} /> Download for iOS</button>
          </div>
          
          <div style={{ position: "relative", borderRadius: 32, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.15)" }}>
                  <th style={{ padding: "30px 40px", textAlign: "left", fontSize: 16, width: "40%" }}>Feature</th>
                  <th style={{ padding: "30px 20px", textAlign: "center", background: "rgba(255,255,255,0.05)" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 40, height: 40, background: "url('https://www.oliveapp.com/_next/static/media/mascot.svg') no-repeat center center", backgroundSize: "contain" }}></div>
                      <span style={{ fontSize: 14, fontWeight: 700 }}>Olive</span>
                    </div>
                  </th>
                  <th style={{ padding: "30px 20px", textAlign: "center" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                      <div style={{ fontSize: 24 }}>🥕</div>
                      <span style={{ fontSize: 14, fontWeight: 700, opacity: 0.7 }}>Yuka</span>
                    </div>
                  </th>
                  <th style={{ padding: "30px 20px", textAlign: "center" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                      <div style={{ fontSize: 24, fontWeight: 900, color: "#fff" }}>B</div>
                      <span style={{ fontSize: 14, fontWeight: 700, opacity: 0.7 }}>Bobby Approved</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Detailed Product Breakdown", olive: true, yuka: true, bobby: true },
                  { label: "Comprehensive Water Data", olive: true, yuka: false, bobby: false },
                  { label: "Seed Oil Free Dining Map", olive: true, yuka: false, bobby: false },
                  { label: "Seed Oil Flagging", olive: true, yuka: false, bobby: true },
                  { label: "Certified Lab-Testing Data", olive: true, yuka: false, bobby: false }
                ].map((row, idx) => (
                  <tr key={idx} style={{ borderBottom: idx === 4 ? "none" : "1px solid rgba(255,255,255,0.1)" }}>
                    <td style={{ padding: "32px 40px", fontSize: 16, fontWeight: 500, color: "rgba(255,255,255,0.9)" }}>{row.label}</td>
                    <td style={{ padding: "32px 20px", textAlign: "center", background: "rgba(255,255,255,0.05)" }}>
                      <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: "50%", background: "#AEB93E" }}>
                        <Check size={16} color="#fff" strokeWidth={3} />
                      </div>
                    </td>
                    <td style={{ padding: "32px 20px", textAlign: "center" }}>
                      {row.yuka ? (
                        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }}>
                          <Check size={16} color="#fff" strokeWidth={3} />
                        </div>
                      ) : <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 20 }}>×</span>}
                    </td>
                    <td style={{ padding: "32px 20px", textAlign: "center" }}>
                      {row.bobby ? (
                        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }}>
                          <Check size={16} color="#fff" strokeWidth={3} />
                        </div>
                      ) : <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 20 }}>×</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, textAlign: "center", marginBottom: 8, color: "#386641" }}>Healthy Choices<br/>Honest Pricing</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, maxWidth: 900, margin: "80px auto 0" }}>
            {/* Monthly */}
            <div style={{ background: "#F0F7F2", borderRadius: 24, padding: 40 }}>
              <p style={{ fontSize: 18, fontWeight: 500, marginBottom: 8, textTransform: "capitalize" }}>monthly</p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 32 }}>
                <span style={{ fontSize: 40, fontWeight: 700 }}>$14.99</span>
                <span style={{ fontSize: 14, opacity: 0.7 }}>/monthly</span>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
                <li style={{ display: "flex", gap: 12, fontSize: 16, fontWeight: 500, alignItems: "center" }}><Check size={20} color="#386641" /> Unlimited Scans</li>
                <li style={{ display: "flex", gap: 12, fontSize: 16, fontWeight: 500, alignItems: "center" }}><Check size={20} color="#386641" /> Unlimited Database Searches</li>
                <li style={{ display: "flex", gap: 12, fontSize: 16, fontWeight: 500, alignItems: "center" }}><Check size={20} color="#386641" /> Comprehensive Lab-Testing Data</li>
              </ul>
              <button className="btn-primary" style={{ width: "100%", justifyContent: "center", borderRadius: 9999 }}><Apple size={18} /> Start My Free Trial</button>
            </div>
            {/* Yearly */}
            <div style={{ background: "#1F3824", color: "#fff", borderRadius: 24, padding: 40, position: "relative" }}>
              <div style={{ position: "absolute", top: -14, right: 24, background: "#AEB93E", color: "#fff", padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: 700 }}>Best Value</div>
              <p style={{ fontSize: 18, fontWeight: 500, marginBottom: 8, textTransform: "capitalize" }}>yearly</p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 40, fontWeight: 700 }}>$4.99</span>
                <span style={{ fontSize: 14, opacity: 0.7 }}>/monthly</span>
              </div>
              <p style={{ fontSize: 13, opacity: 0.6, marginBottom: 32 }}>billed at $59.99/year</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
                <li style={{ display: "flex", gap: 12, fontSize: 16, fontWeight: 500, alignItems: "center" }}><Check size={20} color="#90EE90" /> Everything in monthly</li>
                <li style={{ display: "flex", gap: 12, fontSize: 16, fontWeight: 500, alignItems: "center" }}><Check size={20} color="#90EE90" /> Get 7 months free</li>
                <li style={{ display: "flex", gap: 12, fontSize: 16, fontWeight: 500, alignItems: "center" }}><Check size={20} color="#90EE90" /> 60% Savings</li>
              </ul>
              <button style={{ width: "100%", justifyContent: "center", borderRadius: 9999, background: "#fff", color: "#1F3824", border: "none", padding: "14px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "'Inter', sans-serif" }}><Apple size={18} /> Start My Free Trial</button>
            </div>
          </div>
        </div>
      </section>

      {/* INDEPENDENT */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <h2 className="heading-font" style={{ fontSize: "clamp(48px, 10vw, 110px)", fontWeight: 700, letterSpacing: "-0.04em", color: "#FF9DB4", lineHeight: 0.9 }}>100% Independent. Always.</h2>
          </div>
          <div>
            <p style={{ fontSize: "clamp(18px, 2vw, 24px)", fontWeight: 500, color: "#386641", lineHeight: 1.4, fontFamily: "'DM Sans', sans-serif" }}>
              We <span style={{ color: "#AEB93E" }}>never monetize</span> through brand deals, affiliate links, or ads — so <span style={{ color: "#AEB93E" }}>you can trust</span> our <span style={{ color: "#AEB93E" }}>recommendations</span> are always aligned with our users.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "0 40px 120px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", background: "#F6F1E3", borderRadius: 48, padding: "80px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 48, position: "relative" }}>
            <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, color: "#386641", display: "inline-flex", alignItems: "center", gap: 16 }}>
              Frequently Asked Questions by Parents
              <div style={{ width: 40, height: 40, background: "url('https://www.oliveapp.com/_next/static/media/mascot.svg') no-repeat center center", backgroundSize: "contain" }}></div>
            </h2>
            <div style={{ marginTop: 24 }}>
              <button className="btn-primary" style={{ padding: "12px 24px", fontSize: 14, borderRadius: 9999, background: "#1F3824", color: "#fff" }}>
                <Apple size={18} /> Download for iOS
              </button>
            </div>
          </div>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            {FAQ.map((item, i) => <Accordion key={i} item={item} />)}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: "0 40px 80px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", background: "#1F3824", borderRadius: 32, padding: "80px 60px", textAlign: "center", color: "#fff" }}>
          <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, marginBottom: 32 }}>Keep your family safe with Olive</h2>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, marginBottom: 48, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Check size={20} color="#90EE90" /> <span style={{ fontSize: 16, fontWeight: 500 }}>Effortless food scanning</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Check size={20} color="#90EE90" /> <span style={{ fontSize: 16, fontWeight: 500 }}>Peace of mind for parents</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Check size={20} color="#90EE90" /> <span style={{ fontSize: 16, fontWeight: 500 }}>Healthy product recommendations</span></div>
          </div>
          <button style={{ background: "#fff", color: "#1F3824", border: "none", borderRadius: 9999, padding: "16px 36px", fontSize: 16, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "'Inter', sans-serif" }}><Apple size={20} /> Download for iOS</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "0 40px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", background: "#1F3824", borderRadius: 48, padding: "80px 60px", color: "#fff" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr 1.5fr", gap: 60, marginBottom: 80 }}>
            <div>
              <h4 style={{ fontWeight: 600, fontSize: 16, marginBottom: 24, color: "#fff", opacity: 0.9 }}>Explore More Olive Tools</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {["Explore Foods", "Allergy Scanner App", "Gluten Free Scanner", "Dairy Free App", "Food Ingredient Checker", "Olive Health"].map(l => (
                  <span key={l} style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", cursor: "pointer" }}>{l}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontWeight: 600, fontSize: 16, marginBottom: 24, color: "#fff", opacity: 0.9 }}>About</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {["Blog", "Email us", "Contact us"].map(l => (
                  <span key={l} style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", cursor: "pointer" }}>{l}</span>
                ))}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="120" height="32" viewBox="0 0 235 43" fill="none"><path d="M51.3794 22.8744C50.7456 22.6747 46.7038 24.7708 46.4888 25.6298C46.2737 26.4887 54.0113 42.1087 54.7547 42.4371C55.498 42.7654 58.468 42.7291 58.8188 42.4371C59.1695 42.145 67.2049 26.4956 66.9432 25.6298C66.6816 24.7638 62.7917 21.8492 61.5307 22.8744C60.2698 23.8996 56.4767 33.0691 56.4767 33.0691C56.4767 33.0691 52.0133 23.0741 51.3794 22.8744Z" fill="#C5E1A5"></path><path fillRule="evenodd" clipRule="evenodd" d="M75.784 34.6549C74.9453 34.6396 74.1819 34.6257 73.5794 34.6257C73.5794 35.1707 73.8896 36.1295 76.0495 36.551C77.4942 36.8329 79.4763 36.2989 80.783 35.947C81.4298 35.7728 81.9112 35.643 82.0796 35.6792C82.5881 35.7881 84.9857 38.8758 84.1137 40.5468C83.2419 42.2178 73.325 44.361 69.4745 40.1109C65.624 35.8608 65.5514 30.4845 68.1668 26.852C70.7824 23.2194 73.979 22.7109 76.3402 22.7109C78.7012 22.7109 81.6239 23.0979 84.1137 26.2344C86.6036 29.3712 84.4095 34.1559 83.4599 34.4078C82.0959 34.7696 78.5345 34.7049 75.784 34.6549ZM73.5793 31.1021C73.7851 30.2787 74.6744 28.7733 76.558 28.632C78.9653 28.4514 78.709 30.1096 78.5748 30.9787C78.5681 31.0219 78.5616 31.0632 78.5559 31.1021H73.5793Z" fill="#C5E1A5"></path><path d="M32.4408 13.3464C32.0595 12.6154 26.9215 13.2964 26.636 13.7735C26.3506 14.2505 27.3026 41.5301 27.4797 41.8046C27.657 42.079 37.0964 42.036 37.3851 41.8046C37.6739 41.5731 37.7469 36.9571 37.3851 36.5275C37.0234 36.0979 32.8783 36.1003 32.8783 36.1003C32.8783 36.1003 32.8219 14.0773 32.4408 13.3464Z" fill="#C5E1A5"></path><path d="M44.7833 23.9464C43.9394 23.3245 39.7642 23.1024 38.9202 23.9464C38.0763 24.7903 38.3872 40.6473 38.9202 41.58C39.4532 42.5128 43.9394 42.2907 44.7833 41.58C45.6273 40.8693 45.6273 24.5682 44.7833 23.9464Z" fill="#C5E1A5"></path><path d="M44.7833 14.607C43.9394 13.9851 39.7642 13.7631 38.9202 14.607C38.0763 15.4508 38.3872 19.8595 38.9202 20.7923C39.4532 21.725 43.9394 21.503 44.7833 20.7923C45.6273 20.0816 45.6273 15.2288 44.7833 14.607Z" fill="#C5E1A5"></path><path d="M25.1663 27.0132C25.1663 35.8274 22.081 42.9728 12.5992 42.9728C3.1175 42.9728 0.0322266 35.8274 0.0322266 27.0132C0.0322266 18.1991 7.69597 12.3589 12.5992 12.3589C17.5025 12.3589 25.1663 18.1991 25.1663 27.0132Z" fill="#C5E1A5"></path><path d="M22.2615 1.75041C21.7345 0.808721 17.9008 0.622276 15.7399 1.7504C13.5792 2.87853 12.5756 5.55323 12.7304 7.92803C13.9888 8.30191 15.5759 8.67554 18.2322 7.56102C20.8882 6.44651 22.6101 3.11565 22.2615 1.75041Z" fill="#C5E1A5"></path></svg>
              </div>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginBottom: 24, maxWidth: 300, marginLeft: "auto" }}>Get the latest lab testing data sent directly to your inbox.</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                <input type="email" placeholder="Enter Email address" style={{ padding: "14px 20px", borderRadius: 12, border: "none", background: "rgba(255,255,255,0.1)", color: "#fff", flex: 1, maxWidth: 300, fontFamily: "'DM Sans', sans-serif" }} />
                <button style={{ padding: "14px 24px", borderRadius: 12, border: "none", background: "#fff", color: "#1F3824", fontWeight: 600, cursor: "pointer" }}>Subscribe</button>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 40, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
            <div style={{ display: "flex", gap: 24 }}>
              {["Terms of Service", "Privacy Policy", "Refund Policy", "Medical Consent", "Sign in"].map(l => (
                <span key={l} style={{ cursor: "pointer" }}>{l}</span>
              ))}
            </div>
            <p>© 2026 Olive Inc.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
