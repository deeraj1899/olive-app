import React, { useState, useEffect, useRef } from "react";
import { Check, X, ChevronDown, Star, Apple, Play, ArrowRight, Heart, Share2, Menu } from "lucide-react";

const HERO_PRODUCTS = [
  {
    name: "Larabar Chocolate Chip Cookie Dough Fruit & Nut Bar",
    brand: "Larabar (General Mills)",
    score: 92,
    rating: "Excellent",
    dotColor: "#3ec96e",
    img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop",
    emoji: "🍫",
    bg: "#8B6F47",
    oliverSays: "A clean, whole-food bar made from dates, chocolate chips, and nuts. No artificial additives, preservatives, or seed oils. An excellent grab-and-go snack for the whole family.",
  },
  {
    name: "Sourlittles",
    brand: "YumEarth",
    score: 84,
    rating: "Excellent",
    dotColor: "#3ec96e",
    img: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400&h=400&fit=crop",
    emoji: "🍬",
    bg: "#E8505B",
    oliverSays: "Made with organic fruit juice and free from high-fructose corn syrup, artificial dyes, and common allergens. A fun, cleaner alternative to conventional sour candies.",
  },
  {
    name: "Gradea Raw Pure Jersey Milk",
    brand: "Claravale Farm",
    score: 100,
    rating: "Excellent",
    dotColor: "#3ec96e",
    img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop",
    emoji: "🥛",
    bg: "#F5F0E8",
    oliverSays: "A single-ingredient, raw jersey milk from pasture-raised cows. No additives, no processing aids, no hidden ingredients. The gold standard for dairy.",
  },
  {
    name: "Late July Snacks Thin and Crispy Organic Tortilla Chips",
    brand: "Late July (Campbell's)",
    score: 58,
    rating: "Limit",
    dotColor: "#f0b429",
    img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop",
    emoji: "🌮",
    bg: "#D4A843",
    oliverSays: "While organic, these chips contain sunflower oil which is high in omega-6. The processing level and seed oil content bring the score down. Consider in moderation.",
  },
  {
    name: "Organic Bagels",
    brand: "Killer Dave's",
    score: 43,
    rating: "Avoid",
    dotColor: "#e05c3a",
    img: "https://images.unsplash.com/photo-1585478259715-876acc5be8fc?w=400&h=400&fit=crop",
    emoji: "🥯",
    bg: "#C8956C",
    oliverSays: "Despite the organic label, this product contains several ultra-processed ingredients including soybean oil, dough conditioners, and added sugars that aren't ideal for daily consumption.",
  },
  {
    name: "Cacao-nectar Bar, Oregon Peppermint",
    brand: "Honey Mama's",
    score: 85,
    rating: "Excellent",
    dotColor: "#3ec96e",
    img: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop",
    emoji: "🍫",
    bg: "#4A2C2A",
    oliverSays: "Made with raw honey, coconut oil, and cacao — no refined sugars, seed oils, or artificial flavors. A truly clean treat that satisfies your sweet tooth without compromise.",
  },
];

function HeroPhoneMockup({ products }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [contentVisible, setContentVisible] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIsTransitioning(true);
      setContentVisible(false);
      setTimeout(() => {
        setActiveIndex(prev => (prev + 1) % products.length);
        setTimeout(() => {
          setContentVisible(true);
          setIsTransitioning(false);
        }, 100);
      }, 400);
    }, 3500);
    return () => clearInterval(timerRef.current);
  }, [products.length]);

  const product = products[activeIndex];

  const getThumbStyle = (offset) => {
    const absOffset = Math.abs(offset);
    if (absOffset === 0) return { opacity: 1, transform: "scale(1.08)", filter: "none" };
    if (absOffset === 1) return { opacity: 0.6, transform: "scale(0.88)", filter: "blur(1.5px)" };
    return { opacity: 0.35, transform: "scale(0.75)", filter: "blur(3px)" };
  };

  return (
    <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", paddingBottom: 40 }}>
      {/* Ghost cards left/right */}
      {[-1, 1].map(side => (
        <div key={side} className="hide-mobile" style={{
          position: "absolute",
          [side === -1 ? "left" : "right"]: "calc(50% - 240px)",
          top: 80,
          width: 100, height: 100,
          borderRadius: 20,
          background: "rgba(200,210,190,0.25)",
          filter: "blur(6px)",
          opacity: 0.35,
          zIndex: 0,
        }} />
      ))}

      {/* Phone Frame */}
      <div style={{
        width: "100%",
        maxWidth: 320,
        background: "#ffffff",
        border: "8px solid #e5e5e5",
        borderRadius: 44,
        boxShadow: "0 24px 64px rgba(45,59,29,0.08)",
        overflow: "hidden",
        position: "relative",
        zIndex: 2,
        animation: "phoneFloat 4s ease-in-out infinite",
      }}>
        {/* Dynamic Island */}
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 110, height: 28, background: "#1a1a1a",
          borderRadius: "0 0 18px 18px", zIndex: 20,
          display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 8,
        }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#2a2a2a" }} />
        </div>

        <div style={{ background: "#fff", minHeight: 580, paddingTop: 36, fontFamily: "'Inter', sans-serif" }}>
          {/* Thumbnail Strip */}
          <div style={{ height: 150, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }}>
            <div style={{
              display: "flex", gap: 6, alignItems: "center", justifyContent: "center",
              transition: "transform 0.5s ease-in-out",
            }}>
              {[-2, -1, 0, 1, 2].map(offset => {
                const idx = (activeIndex + offset + products.length) % products.length;
                const style = getThumbStyle(offset);
                return (
                  <div key={offset} style={{
                    width: offset === 0 ? 120 : 90,
                    height: offset === 0 ? 120 : 90,
                    borderRadius: 18,
                    overflow: "hidden",
                    flexShrink: 0,
                    transition: "all 0.5s ease-in-out",
                    position: "relative",
                    background: products[idx].bg || "#e8ede8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: offset === 0 ? 48 : 36,
                    ...style,
                  }}>
                    <span style={{ position: "relative", zIndex: 1 }}>{products[idx].emoji}</span>
                    <img src={products[idx].img} alt={products[idx].name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, zIndex: 2 }}
                      onError={e => { e.target.style.display = "none"; }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pagination dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 5, padding: "8px 0" }}>
            {products.map((_, i) => (
              <div key={i} style={{
                width: 5, height: 5, borderRadius: "50%",
                background: i === activeIndex ? "#3a3a3a" : "#d0d0d0",
                transition: "background 0.3s",
              }} />
            ))}
          </div>

          {/* Product Detail Card — animated */}
          <div style={{
            padding: "12px 16px",
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? "translateY(0)" : "translateY(-12px)",
            transition: contentVisible
              ? "opacity 0.5s ease-out, transform 0.5s ease-out"
              : "opacity 0.4s ease-in, transform 0.4s ease-in",
          }}>
            <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
              <div style={{
                width: 80, height: 90, borderRadius: 12, flexShrink: 0, position: "relative", overflow: "hidden",
                background: product.bg || "#e8ede8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32
              }}>
                <span style={{ position: "relative", zIndex: 1 }}>{product.emoji}</span>
                <img src={product.img} alt={product.name} style={{
                  width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, zIndex: 2
                }} onError={e => { e.target.style.display = "none"; }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#111", lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                  {product.name}
                </p>
                <p style={{ margin: "4px 0 8px", fontSize: 13, color: "#888", fontWeight: 400 }}>
                  {product.brand}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: product.dotColor }} />
                  <span style={{ fontSize: 18, fontWeight: 700, color: "#111" }}>{product.score}/100</span>
                </div>
                <p style={{ margin: "2px 0 0", fontSize: 12, color: "#888", fontWeight: 400 }}>{product.rating}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 4 }}>
                <Heart size={18} color="#c8c8c8" />
                <Share2 size={18} color="#c8c8c8" />
              </div>
            </div>

            {/* Oliver Says Card */}
            <div style={{
              border: "1px solid #f0f0f0", borderRadius: 16, padding: "14px 16px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.05)", marginBottom: 12,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#AEB93E", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🫒</div>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>Oliver Says:</span>
              </div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "#444", fontStyle: "italic" }}>
                "{product.oliverSays}"
              </p>
            </div>

            {/* Breakdown heading (partially visible) */}
            <p style={{ fontSize: 15, fontWeight: 700, color: "#111", margin: 0 }}>Breakdown</p>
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

function ContinuousStrip({ products }) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let startTime = performance.now();
    let frameId;
    const duration = 1200; // 1.2s per item

    const animate = (time) => {
      const elapsed = time - startTime;
      const totalOffset = (elapsed / duration);
      setOffset(totalOffset);
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: 100, display: "flex", justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
      {products.map((p, i) => {
        let pos = (i - offset) % products.length;
        if (pos < -products.length / 2) pos += products.length;
        if (pos > products.length / 2) pos -= products.length;

        const absPos = Math.abs(pos);
        
        let scale = 1.0;
        let opacity = 1;
        let blur = 0;
        
        if (absPos <= 1) {
          scale = 1.0 - (0.18 * absPos);
          opacity = 1 - (0.5 * absPos);
          blur = 1.5 * absPos;
        } else if (absPos <= 2) {
          const localPos = absPos - 1;
          scale = 0.82 - (0.12 * localPos);
          opacity = 0.5 - (0.25 * localPos);
          blur = 1.5 + (1.5 * localPos);
        } else {
          scale = 0.70;
          opacity = 0;
          blur = 3;
        }

        const translateX = pos * 98;

        return (
          <div key={i} style={{
            position: "absolute",
            width: 90, height: 90, borderRadius: 16, overflow: "hidden",
            transform: `translateX(${translateX}px) scale(${scale})`,
            opacity: opacity,
            filter: blur > 0 ? `blur(${blur}px)` : "none",
            border: absPos < 0.5 ? "1px solid rgba(0,0,0,0.1)" : "none",
            zIndex: Math.round(10 - absPos),
            willChange: "transform, opacity, filter"
          }}>
            <img src={p.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        );
      })}
    </div>
  );
}

function HowItWorksSection() {
  return (
    <section className="padding-mobile padding-y-mobile" style={{ background: "#f0f4ec", padding: "48px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <h2 className="heading-font" style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 600, marginBottom: 80, color: "#111111", letterSpacing: "-0.02em", textAlign: "center" }}>
          How It Works
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          
          {/* Card 1 */}
          <div style={{ background: "#ffffff", borderRadius: 20, border: "1px solid rgba(0,0,0,0.06)", padding: "28px 28px 32px", overflow: "hidden", fontFamily: "'Inter', sans-serif" }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111111", marginBottom: 20 }}>Scan & Detect</h3>
            <div style={{ height: 200, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 220, height: 200, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* 4 corner brackets */}
                <div style={{ position: "absolute", top: 0, left: 0, width: 24, height: 24, borderTop: "2px solid #888", borderLeft: "2px solid #888", borderRadius: "4px 0 0 0" }} />
                <div style={{ position: "absolute", top: 0, right: 0, width: 24, height: 24, borderTop: "2px solid #888", borderRight: "2px solid #888", borderRadius: "0 4px 0 0" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, width: 24, height: 24, borderBottom: "2px solid #888", borderLeft: "2px solid #888", borderRadius: "0 0 0 4px" }} />
                <div style={{ position: "absolute", bottom: 0, right: 0, width: 24, height: 24, borderBottom: "2px solid #888", borderRight: "2px solid #888", borderRadius: "0 0 4px 0" }} />
                
                {/* Avocado Image */}
                <img src="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop" alt="Avocado" style={{ width: 140, height: 160, objectFit: "cover", borderRadius: 12, transform: "translateX(4px)" }} />
                
                {/* Scan Line */}
                <div className="scan-line" style={{ position: "absolute", left: 0, right: 0, height: 2, background: "#2d4a1e", zIndex: 10 }} />

                {/* Sparkles */}
                <svg className="star-1" width="12" height="12" viewBox="0 0 24 24" style={{ position: "absolute", top: "15%", left: "10%", fill: "#888" }}><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" /></svg>
                <svg className="star-2" width="8" height="8" viewBox="0 0 24 24" style={{ position: "absolute", top: "20%", right: "15%", fill: "#888" }}><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" /></svg>
                <svg className="star-3" width="14" height="14" viewBox="0 0 24 24" style={{ position: "absolute", bottom: "25%", left: "15%", fill: "#888" }}><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" /></svg>
                <svg className="star-4" width="8" height="8" viewBox="0 0 24 24" style={{ position: "absolute", bottom: "15%", right: "20%", fill: "#888" }}><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" /></svg>
                <svg className="star-5" width="10" height="10" viewBox="0 0 24 24" style={{ position: "absolute", top: "50%", left: "5%", fill: "#888" }}><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" /></svg>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: "#555555", fontWeight: 400, marginTop: 20 }}>
              When you open Olive simply scan the barcode to instantly detect product ingredients. Olive's intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.
            </p>
          </div>

          {/* Card 2 */}
          <div style={{ background: "#ffffff", borderRadius: 20, border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 8px 32px rgba(0,0,0,0.08)", padding: "28px 28px 32px", overflow: "hidden", fontFamily: "'Inter', sans-serif" }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111111", marginBottom: 20 }}>Data Analysis & Validation</h3>
            <div style={{ height: 160, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              {/* Blurred Glow */}
              <div style={{ position: "absolute", width: "100%", height: 100, background: "rgba(100, 150, 100, 0.2)", filter: "blur(20px)", opacity: 0.3 }} />
              
              <ContinuousStrip products={HERO_PRODUCTS} />

              {/* Badge */}
              <div style={{ marginTop: 16, background: "rgba(240, 246, 238, 0.95)", border: "1px solid rgba(100,160,80,0.25)", borderRadius: 50, padding: "8px 18px", display: "flex", alignItems: "center", gap: 8, zIndex: 1 }}>
                <div style={{ width: 18, height: 18, background: "#3ec96e", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Check size={12} color="#fff" strokeWidth={3} />
                </div>
                <span style={{ fontSize: 14, fontWeight: 500, color: "#2d4a1e" }}>Safe to consume</span>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: "#555555", fontWeight: 400, marginTop: 20 }}>
              After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess
            </p>
          </div>

          {/* Card 3 */}
          <div style={{ background: "#ffffff", borderRadius: 20, border: "1px solid rgba(0,0,0,0.06)", padding: "28px 28px 32px", overflow: "hidden", fontFamily: "'Inter', sans-serif" }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111111", marginBottom: 20 }}>Actionable Insights & Recommendations</h3>
            <div style={{ height: 200, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ position: "relative", width: 240, height: 180, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* Left Photo */}
                <img src={HERO_PRODUCTS[0].img} style={{ position: "absolute", left: 10, width: 100, height: 130, borderRadius: 14, objectFit: "cover", transform: "rotate(-5deg)", zIndex: 1 }} />
                {/* Right Photo */}
                <img src={HERO_PRODUCTS[1].img} style={{ position: "absolute", right: 10, width: 100, height: 130, borderRadius: 14, objectFit: "cover", transform: "rotate(5deg)", zIndex: 2 }} />
                {/* Center Photo */}
                <img src={HERO_PRODUCTS[4].img} style={{ position: "absolute", width: 130, height: 180, borderRadius: 14, objectFit: "cover", boxShadow: "0 4px 16px rgba(0,0,0,0.15)", zIndex: 3 }} />
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: "#555555", fontWeight: 400, marginTop: 20 }}>
              Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health & nutrition.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function OliveLanding() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh", padding: 24, fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Outfit:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
        .nav-link:hover { color: #AEB93E !important; }
        .btn-primary { transition: all 0.2s ease; cursor: pointer; border: none; font-family: 'Inter', sans-serif; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(56,102,65,0.2); opacity: 0.9; }
        .card-hover { transition: transform 0.3s ease; }
        .card-hover:hover { transform: translateY(-8px); }
        .heading-font { font-family: 'Outfit', sans-serif; }
        @keyframes phoneFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes scan {
          0%   { top: 10%; }
          50%  { top: 88%; }
          100% { top: 10%; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0.6); }
          50%       { opacity: 1; transform: scale(1.0); }
        }
        .star-1 { animation: twinkle 1.8s ease-in-out infinite; animation-delay: 0s; }
        .star-2 { animation: twinkle 2.2s ease-in-out infinite; animation-delay: 0.4s; }
        .star-3 { animation: twinkle 1.5s ease-in-out infinite; animation-delay: 0.9s; }
        .star-4 { animation: twinkle 2.0s ease-in-out infinite; animation-delay: 1.3s; }
        .star-5 { animation: twinkle 1.7s ease-in-out infinite; animation-delay: 0.6s; }
        .scan-line { animation: scan 2s ease-in-out infinite; }

        /* Responsive Utilities */
        @media (max-width: 768px) {
          .nav-links, .nav-actions { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .hero-h1 { font-size: 40px !important; line-height: 1.1 !important; }
          .flex-col-mobile { flex-direction: column !important; }
          .grid-1-mobile { grid-template-columns: 1fr !important; }
          .padding-mobile { padding-left: 16px !important; padding-right: 16px !important; }
          .padding-y-mobile { padding-top: 48px !important; padding-bottom: 48px !important; }
          .margin-x-mobile { margin-left: 12px !important; margin-right: 12px !important; }
          .margin-top-mobile { margin-top: 24px !important; }
          .align-center-mobile { text-align: center !important; justify-content: center !important; align-items: center !important; }
          .table-scroll { overflow-x: auto; }
          .hide-mobile { display: none !important; }
          .border-radius-mobile { border-radius: 24px !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>

      {/* TOP CONTAINER (NAVBAR + HERO) */}
      <div style={{ background: "#F7FBF7", borderRadius: 40, overflow: "hidden", border: "1px solid rgba(45,59,29,0.03)" }}>
        {/* NAVBAR */}
        <nav className="padding-mobile" style={{ padding: "0 64px", height: 80, display: "flex", alignItems: "center" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", cursor: "pointer", flex: 1 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="140" height="56" viewBox="0 0 86 44" fill="none" style={{ display: "block" }}>
                <path d="M51.3794 22.8744C50.7456 22.6747 46.7038 24.7708 46.4888 25.6298C46.2737 26.4887 54.0113 42.1087 54.7547 42.4371C55.498 42.7654 58.468 42.7291 58.8188 42.4371C59.1695 42.145 67.2049 26.4956 66.9432 25.6298C66.6816 24.7638 62.7917 21.8492 61.5307 22.8744C60.2698 23.8996 56.4767 33.0691 56.4767 33.0691C56.4767 33.0691 52.0133 23.0741 51.3794 22.8744Z" fill="#AEB93E"></path>
                <path fillRule="evenodd" clipRule="evenodd" d="M75.784 34.6549C74.9453 34.6396 74.1819 34.6257 73.5794 34.6257C73.5794 35.1707 73.8896 36.1295 76.0495 36.551C77.4942 36.8329 79.4763 36.2989 80.783 35.947C81.4298 35.7728 81.9112 35.643 82.0796 35.6792C82.5881 35.7881 84.9857 38.8758 84.1137 40.5468C83.2419 42.2178 73.325 44.361 69.4745 40.1109C65.624 35.8608 65.5514 30.4845 68.1668 26.852C70.7824 23.2194 73.979 22.7109 76.3402 22.7109C78.7012 22.7109 81.6239 23.0979 84.1137 26.2344C86.6036 29.3712 84.4095 34.1559 83.4599 34.4078C82.0959 34.7696 78.5345 34.7049 75.784 34.6549ZM73.5793 31.1021C73.7851 30.2787 74.6744 28.7733 76.558 28.632C78.9653 28.4514 78.709 30.1096 78.5748 30.9787C78.5681 31.0219 78.5616 31.0632 78.5559 31.1021H73.5793Z" fill="#AEB93E"></path>
                <path d="M32.4408 13.3464C32.0595 12.6154 26.9215 13.2964 26.636 13.7735C26.3506 14.2505 27.3026 41.5301 27.4797 41.8046C27.657 42.079 37.0964 42.036 37.3851 41.8046C37.6739 41.5731 37.7469 36.9571 37.3851 36.5275C37.0234 36.0979 32.8783 36.1003 32.8783 36.1003C32.8783 36.1003 32.8219 14.0773 32.4408 13.3464Z" fill="#AEB93E"></path>
                <path d="M44.7833 23.9464C43.9394 23.3245 39.7642 23.1024 38.9202 23.9464C38.0763 24.7903 38.3872 40.6473 38.9202 41.58C39.4532 42.5128 43.9394 42.2907 44.7833 41.58C45.6273 40.8693 45.6273 24.5682 44.7833 23.9464Z" fill="#AEB93E"></path>
                <path d="M44.7833 14.607C43.9394 13.9851 39.7642 13.7631 38.9202 14.607C38.0763 15.4508 38.3872 19.8595 38.9202 20.7923C39.4532 21.725 43.9394 21.503 44.7833 20.7923C45.6273 20.0816 45.6273 15.2288 44.7833 14.607Z" fill="#AEB93E"></path>
                <path d="M11.6445 7.9541C12.4104 9.37799 12.8738 10.4285 12.7638 12.2955" stroke="#B47E54" strokeWidth="1.74943" strokeLinecap="round"></path>
                <path d="M25.1663 27.0132C25.1663 35.8274 22.081 42.9728 12.5992 42.9728C3.1175 42.9728 0.0322266 35.8274 0.0322266 27.0132C0.0322266 18.1991 7.69597 12.3589 12.5992 12.3589C17.5025 12.3589 25.1663 18.1991 25.1663 27.0132Z" fill="#AEB93E"></path>
                <path d="M25.1668 27.0132C25.1668 35.8272 22.0816 42.9726 12.5998 42.9726C8.59668 42.9726 5.73372 41.6989 3.76172 39.5639C6.2414 40.6582 9.69106 41.6785 13.4808 41.3384C17.2705 40.9983 23.0118 39.5639 25.1668 27.0132Z" fill="black" fillOpacity="0.17"></path>
                <path d="M22.2615 1.75041C21.7345 0.808721 17.9008 0.622276 15.7399 1.7504C13.5792 2.87853 12.5756 5.55323 12.7304 7.92803C13.9888 8.30191 15.5759 8.67554 18.2322 7.56102C20.8882 6.44651 22.6101 3.11565 22.2615 1.75041Z" fill="#AEB93E"></path>
                <path d="M20.5462 2.678C20.721 2.20308 16.6358 6.00599 13.0654 7.26714C13.0654 7.26714 15.7484 6.79644 17.2876 5.70094C18.8267 4.60545 20.2372 3.5175 20.5462 2.678Z" fill="#8F9838"></path>
                <path d="M5.94531 23.5363C5.94531 22.4632 6.81526 21.5933 7.8884 21.5933C8.96155 21.5933 9.83151 22.4632 9.83151 23.5363V24.0836C9.83151 25.1567 8.96155 26.0266 7.8884 26.0266C6.81526 26.0266 5.94531 25.1567 5.94531 24.0836V23.5363Z" fill="#2D2D2D"></path>
                <path d="M15.3652 23.5363C15.3652 22.4632 16.2351 21.5933 17.3083 21.5933C18.3814 21.5933 19.2514 22.4632 19.2514 23.5363V24.0836C19.2514 25.1567 18.3814 26.0266 17.3083 26.0266C16.2351 26.0266 15.3652 25.1567 15.3652 24.0836V23.5363Z" fill="#2D2D2D"></path>
                <path d="M11.168 25.903C11.4712 26.3679 11.9867 26.6672 12.6389 26.6672C13.4864 26.6672 13.8868 26.378 14.2133 25.8237" stroke="#2D2D2D" strokeWidth="0.728929" strokeLinecap="round"></path>
                <path d="M8.89323 23.2728C9.19778 23.2728 9.44467 23.0259 9.44467 22.7214C9.44467 22.4168 9.19778 22.1699 8.89323 22.1699C8.58868 22.1699 8.3418 22.4168 8.3418 22.7214C8.3418 23.0259 8.58868 23.2728 8.89323 23.2728Z" fill="#D9D9D9"></path>
                <path d="M18.3249 23.2728C18.6294 23.2728 18.8763 23.0259 18.8763 22.7214C18.8763 22.4168 18.6294 22.1699 18.3249 22.1699C18.0203 22.1699 17.7734 22.4168 17.7734 22.7214C17.7734 23.0259 18.0203 23.2728 18.3249 23.2728Z" fill="#D9D9D9"></path>
              </svg>
            </div>
            <div className="nav-links" style={{ display: "flex", gap: 2, flex: 2, justifyContent: "center", alignItems: "center" }}>
              {[
                { l: "Solutions", d: true },
                { l: "Features", d: false },
                { l: "Pricing", d: false },
                { l: "Blog", d: true },
                { l: "Restaurants", d: false },
                { l: "Food", d: true }
              ].map(item => (
                <span key={item.l} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, fontFamily: "'Inter', sans-serif", fontWeight: 400, cursor: "pointer", padding: "8px 16px", borderRadius: 8, color: "#525252" }} className="nav-link">
                  {item.l}
                  {item.d && <ChevronDown size={16} strokeWidth={2} />}
                </span>
              ))}
            </div>
            <div className="nav-actions" style={{ flex: 1, display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: 14, fontFamily: "'Inter', sans-serif", fontWeight: 400, color: "#386641", cursor: "pointer" }}>Sign in</span>
              <button className="btn-primary" style={{ padding: "12px 24px", fontSize: 16, fontFamily: "'Inter', sans-serif", borderRadius: 9999, background: "#386641", color: "#fff", fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
                Get Olive <ArrowRight size={16} />
              </button>
            </div>
            <div className="mobile-menu-btn" style={{ cursor: "pointer" }}>
              <Menu size={28} color="#386641" />
            </div>
          </div>
        </nav>

        {/* HERO */}
        <section className="padding-mobile padding-y-mobile" style={{ padding: "80px 64px 0", textAlign: "center", position: "relative" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", padding: "6px 20px 6px 6px", borderRadius: 9999, marginBottom: 16, border: "1px solid rgba(45,59,29,0.05)", boxShadow: "0 4px 12px rgba(45,59,29,0.03)" }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                {["https://i.pravatar.cc/100?img=12", "https://i.pravatar.cc/100?img=13", "https://i.pravatar.cc/100?img=14", "https://i.pravatar.cc/100?img=15"].map((src, i) => (
                  <img key={i} src={src} alt="user" style={{ width: 32, height: 32, borderRadius: "50%", border: "2px solid #e5e5e5", marginLeft: i === 0 ? 0 : -12, zIndex: 4 - i, objectFit: "cover" }} />
                ))}
              </div>
              <span style={{ fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 400, color: "#525252" }}>Trusted by thousands of healthy families</span>
            </div>
            <h1 className="heading-font hero-h1" style={{ fontSize: 72, fontWeight: 600, letterSpacing: "-0.025em", color: "#253612", lineHeight: 1.05, marginBottom: 16, maxWidth: 672, margin: "16px auto 16px", textWrap: "balance" }}>
              The Safest Way to Shop for Groceries
            </h1>
            <p className="padding-mobile" style={{ fontSize: 18, color: "#1F1F1F99", maxWidth: 480, margin: "0 auto 32px", lineHeight: 1.6, fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>
              Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your Family's Diet and Get Expert-Backed Food Insights
            </p>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, marginBottom: 80 }}>
              <button className="btn-primary" style={{ padding: "12px 24px", fontSize: 14, borderRadius: 9999, background: "#386641", color: "#fff", display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 500, fontFamily: "'Inter', sans-serif" }}>
                <Apple size={18} /> Download for iOS
              </button>
              <span style={{ fontSize: 14, fontFamily: "'Inter', sans-serif", fontWeight: 500, color: "#253612", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}>
                Join the Olive Community <ArrowRight size={16} />
              </span>
            </div>

            <div style={{ display: "flex", justifyContent: "center", position: "relative", width: "100%", maxWidth: 1000, margin: "0 auto" }}>
              <HeroPhoneMockup products={HERO_PRODUCTS} />
            </div>
          </div>
        </section>
      </div>

      {/* THREE STEPS */}
      <HowItWorksSection />

      {/* HEALTH BENEFITS */}
      <section className="padding-mobile padding-y-mobile margin-x-mobile border-radius-mobile" style={{ background: "#386641", color: "#fff", padding: "64px 80px", borderRadius: 40, margin: "0 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="flex-col-mobile align-center-mobile" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 80, gap: 32 }}>
            <h2 className="heading-font hero-h1" style={{ fontSize: "clamp(32px, 5vw, 64px)", fontWeight: 600, maxWidth: 600, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Health Benefits of Using Olive</h2>
            <div style={{ maxWidth: 400 }}>
              <p style={{ fontSize: 18, color: "rgba(255,255,255,0.8)", marginBottom: 32, lineHeight: 1.5 }}>Empowering you to make better choices for your family's health through data-backed transparency.</p>
              <button className="btn-primary" style={{ padding: "14px 28px", fontSize: 15, borderRadius: 9999, background: "#fff", color: "#386641", fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}><Apple size={18} /> Download for iOS</button>
            </div>
          </div>
          <div className="grid-1-mobile" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {[
              { t: "Actionable Ingredient Insights", d: "Olive breaks down every ingredient into clear, actionable information for total clarity.", c: "#AEB93E" },
              { t: "Product Scoring", d: "Olive scores products out of 100 based on additives, seedoils, processing level, and toxins.", c: "#FF9DB4" },
              { t: "Expert-Designed System", d: "Our ranking system is designed by registered holistic health experts for accuracy.", c: "#C5E1A5" }
            ].map((item, i) => (
              <div key={i} className="card-hover" style={{ background: "rgba(255,255,255,0.05)", borderRadius: 40, padding: 48, border: "1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: item.c, marginBottom: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Check size={24} color="#fff" strokeWidth={3} />
                </div>
                <h4 className="heading-font" style={{ fontSize: 24, fontWeight: 600, marginBottom: 20 }}>{item.t}</h4>
                <p style={{ fontSize: 17, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="padding-mobile padding-y-mobile" style={{ background: "#F7FBF7", padding: "100px 40px", color: "#1F3824" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, marginBottom: 16, color: "#1F3824" }}>Real Mothers<br/>Real Results</h2>
          <p style={{ fontSize: 14, color: "rgba(31,56,36,0.6)", maxWidth: 600, margin: "0 auto 60px", fontFamily: "'DM Sans', sans-serif" }}>Join thousands of satisfied parents who trust Olive to help them make healthier choices for their families.</p>
          <div className="grid-1-mobile" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 30 }}>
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
      <section className="padding-mobile padding-y-mobile" style={{ padding: "120px 40px" }}>
        <div className="padding-mobile padding-y-mobile border-radius-mobile" style={{ maxWidth: 1000, margin: "0 auto", background: "#386641", borderRadius: 48, padding: "80px 48px", color: "#fff" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, marginBottom: 32 }}>Olive Food Scanner App vs. The Rest</h2>
            <button className="btn-primary" style={{ padding: "14px 32px", fontSize: 16, borderRadius: 9999, background: "#fff", color: "#386641", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 8 }}><Apple size={18} /> Download for iOS</button>
          </div>
          
          <div className="table-scroll" style={{ position: "relative", borderRadius: 32, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)" }}>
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
      <section className="padding-mobile padding-y-mobile" style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="heading-font" style={{ fontSize: "clamp(24px, 4vw, 51.2px)", fontWeight: 500, textAlign: "center", marginBottom: 8, color: "#386641" }}>Healthy Choices<br/>Honest Pricing</h2>
          <div className="grid-1-mobile" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, maxWidth: 900, margin: "80px auto 0" }}>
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
      <section className="padding-mobile padding-y-mobile" style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 48px" }}>
        <div className="grid-1-mobile" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <h2 className="heading-font hero-h1" style={{ fontSize: "clamp(48px, 10vw, 110px)", fontWeight: 700, letterSpacing: "-0.04em", color: "#FF9DB4", lineHeight: 0.9 }}>100% Independent. Always.</h2>
          </div>
          <div>
            <p style={{ fontSize: "clamp(18px, 2vw, 24px)", fontWeight: 500, color: "#386641", lineHeight: 1.4, fontFamily: "'DM Sans', sans-serif" }}>
              We <span style={{ color: "#AEB93E" }}>never monetize</span> through brand deals, affiliate links, or ads — so <span style={{ color: "#AEB93E" }}>you can trust</span> our <span style={{ color: "#AEB93E" }}>recommendations</span> are always aligned with our users.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="padding-mobile padding-y-mobile" style={{ padding: "0 40px 120px" }}>
        <div className="padding-mobile padding-y-mobile border-radius-mobile" style={{ maxWidth: 1200, margin: "0 auto", background: "#F6F1E3", borderRadius: 48, padding: "80px 40px" }}>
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
      <section className="padding-mobile padding-y-mobile" style={{ padding: "0 40px 80px" }}>
        <div className="padding-mobile padding-y-mobile border-radius-mobile" style={{ maxWidth: 1200, margin: "0 auto", background: "#1F3824", borderRadius: 32, padding: "80px 60px", textAlign: "center", color: "#fff" }}>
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
      <footer className="padding-mobile padding-y-mobile" style={{ padding: "0 40px 40px" }}>
        <div className="padding-mobile padding-y-mobile border-radius-mobile" style={{ maxWidth: 1200, margin: "0 auto", background: "#1F3824", borderRadius: 48, padding: "80px 60px", color: "#fff" }}>
          <div className="grid-1-mobile" style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr 1.5fr", gap: 60, marginBottom: 80 }}>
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
            <div className="align-center-mobile" style={{ textAlign: "right" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="120" height="32" viewBox="0 0 235 43" fill="none"><path d="M51.3794 22.8744C50.7456 22.6747 46.7038 24.7708 46.4888 25.6298C46.2737 26.4887 54.0113 42.1087 54.7547 42.4371C55.498 42.7654 58.468 42.7291 58.8188 42.4371C59.1695 42.145 67.2049 26.4956 66.9432 25.6298C66.6816 24.7638 62.7917 21.8492 61.5307 22.8744C60.2698 23.8996 56.4767 33.0691 56.4767 33.0691C56.4767 33.0691 52.0133 23.0741 51.3794 22.8744Z" fill="#C5E1A5"></path><path fillRule="evenodd" clipRule="evenodd" d="M75.784 34.6549C74.9453 34.6396 74.1819 34.6257 73.5794 34.6257C73.5794 35.1707 73.8896 36.1295 76.0495 36.551C77.4942 36.8329 79.4763 36.2989 80.783 35.947C81.4298 35.7728 81.9112 35.643 82.0796 35.6792C82.5881 35.7881 84.9857 38.8758 84.1137 40.5468C83.2419 42.2178 73.325 44.361 69.4745 40.1109C65.624 35.8608 65.5514 30.4845 68.1668 26.852C70.7824 23.2194 73.979 22.7109 76.3402 22.7109C78.7012 22.7109 81.6239 23.0979 84.1137 26.2344C86.6036 29.3712 84.4095 34.1559 83.4599 34.4078C82.0959 34.7696 78.5345 34.7049 75.784 34.6549ZM73.5793 31.1021C73.7851 30.2787 74.6744 28.7733 76.558 28.632C78.9653 28.4514 78.709 30.1096 78.5748 30.9787C78.5681 31.0219 78.5616 31.0632 78.5559 31.1021H73.5793Z" fill="#C5E1A5"></path><path d="M32.4408 13.3464C32.0595 12.6154 26.9215 13.2964 26.636 13.7735C26.3506 14.2505 27.3026 41.5301 27.4797 41.8046C27.657 42.079 37.0964 42.036 37.3851 41.8046C37.6739 41.5731 37.7469 36.9571 37.3851 36.5275C37.0234 36.0979 32.8783 36.1003 32.8783 36.1003C32.8783 36.1003 32.8219 14.0773 32.4408 13.3464Z" fill="#C5E1A5"></path><path d="M44.7833 23.9464C43.9394 23.3245 39.7642 23.1024 38.9202 23.9464C38.0763 24.7903 38.3872 40.6473 38.9202 41.58C39.4532 42.5128 43.9394 42.2907 44.7833 41.58C45.6273 40.8693 45.6273 24.5682 44.7833 23.9464Z" fill="#C5E1A5"></path><path d="M44.7833 14.607C43.9394 13.9851 39.7642 13.7631 38.9202 14.607C38.0763 15.4508 38.3872 19.8595 38.9202 20.7923C39.4532 21.725 43.9394 21.503 44.7833 20.7923C45.6273 20.0816 45.6273 15.2288 44.7833 14.607Z" fill="#C5E1A5"></path><path d="M25.1663 27.0132C25.1663 35.8274 22.081 42.9728 12.5992 42.9728C3.1175 42.9728 0.0322266 35.8274 0.0322266 27.0132C0.0322266 18.1991 7.69597 12.3589 12.5992 12.3589C17.5025 12.3589 25.1663 18.1991 25.1663 27.0132Z" fill="#C5E1A5"></path><path d="M22.2615 1.75041C21.7345 0.808721 17.9008 0.622276 15.7399 1.7504C13.5792 2.87853 12.5756 5.55323 12.7304 7.92803C13.9888 8.30191 15.5759 8.67554 18.2322 7.56102C20.8882 6.44651 22.6101 3.11565 22.2615 1.75041Z" fill="#C5E1A5"></path></svg>
              </div>
              <p className="align-center-mobile" style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginBottom: 24, maxWidth: 300, marginLeft: "auto" }}>Get the latest lab testing data sent directly to your inbox.</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }} className="flex-col-mobile align-center-mobile">
                <input type="email" placeholder="Enter Email address" style={{ padding: "14px 20px", borderRadius: 12, border: "none", background: "rgba(255,255,255,0.1)", color: "#fff", flex: 1, maxWidth: 300, fontFamily: "'DM Sans', sans-serif" }} />
                <button style={{ padding: "14px 24px", borderRadius: 12, border: "none", background: "#fff", color: "#1F3824", fontWeight: 600, cursor: "pointer" }}>Subscribe</button>
              </div>
            </div>
          </div>
          <div className="flex-col-mobile" style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 40, display: "flex", justifyContent: "space-between", gap: 24, alignItems: "center", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
            <div className="flex-col-mobile" style={{ display: "flex", gap: 24, alignItems: "center" }}>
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
