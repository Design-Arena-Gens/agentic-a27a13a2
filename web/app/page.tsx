"use client";
import { useState } from "react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const startNow = () => {
    const el = document.getElementById("final-cta");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="container">
      <header className="header">
        <div className="logo">Crumbl</div>
      </header>

      <section className="hero">
        <h1 className="headline">Get a $100 Crumbl Gift Card</h1>
        <p className="subhead">
          Review your favorite cookie flavors and earn a $100 gift card as a
          thank you for your feedback.
        </p>
        <button className="cta" onClick={startNow} aria-label="Start now">
          START NOW
        </button>

        <div className="proofBar" aria-live="polite">
          <div>✅ Marcus from Austin, TX just claimed her $100 reward</div>
          <div>👥 850 users browsing now</div>
        </div>

        <div className="visual">
          <div className="giftCard">$100</div>
          <span className="badge">✔️ Verified by TikTok</span>
        </div>
      </section>

      <section className="howItWorks">
        <h2 className="howTitle">How It Works</h2>
        <p className="howSub">Five simple steps to earn your Crumbl gift card</p>
        <div className="steps">
          <div className="step">
            <div className="stepIcon">✨</div>
            <div>
              <div className="stepTitle">Click &#39;START NOW&#39;</div>
              <div>Begin your journey to earning a $100 Crumbl gift card</div>
            </div>
          </div>
          <div className="step">
            <div className="stepIcon">✉️</div>
            <div>
              <div className="stepTitle">Enter your email and cookie preferences</div>
              <div>Tell us about your favorite Crumbl flavors</div>
            </div>
          </div>
          <div className="step">
            <div className="stepIcon">📋</div>
            <div>
              <div className="stepTitle">Complete the Crumbl flavor survey</div>
              <div>Share your honest feedback about cookie experiences</div>
            </div>
          </div>
          <div className="step">
            <div className="stepIcon">✅</div>
            <div>
              <div className="stepTitle">Finish 5+ simple offers</div>
              <div>Complete quick tasks like app downloads or surveys</div>
            </div>
          </div>
          <div className="step">
            <div className="stepIcon">🎁</div>
            <div>
              <div className="stepTitle">Receive your $100 Crumbl gift card</div>
              <div>Get your reward delivered via email within 24-48 hours</div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          <button className="cta" onClick={startNow}>START NOW</button>
        </div>
      </section>

      <section className="testi">
        <div className="stars">★★★★★</div>
        <div style={{ fontSize: 28, marginBottom: 8 }}>“</div>
        <div className="quote">
          Reviewed a few cookies, got my gift card two days later. I bought six
          boxes. No regrets.
        </div>
        <div className="attr">— Tyler S., Scottsdale, AZ</div>
      </section>

      <section className="faq">
        <h2 className="howTitle">Frequently Asked Questions</h2>
        <p className="howSub">Everything you need to know about earning your reward</p>
        {[
          "How long does it take?",
          "What kind of offers are required?",
          "How will I get the gift card?",
          "Is this really free?",
          "Can I do this more than once?",
        ].map((q, idx) => (
          <div className="faqItem" key={idx}>
            <button
              className="faqBtn"
              aria-expanded={openFaq === idx}
              onClick={() => toggleFaq(idx)}
            >
              {q}
            </button>
            {openFaq === idx && (
              <div className="faqAnswer">
                {idx === 0 && "Most people finish in 10–20 minutes depending on offer availability."}
                {idx === 1 && "Typical offers include app installs, free trials, short surveys, or sign-ups."}
                {idx === 2 && "We send a $100 Crumbl e-gift card to your email within 24–48 hours."}
                {idx === 3 && "Yes. No purchase required. Some offers may have optional paid upgrades—those are not required."}
                {idx === 4 && "To keep things fair, it's limited to one successful reward per person."}
              </div>
            )}
          </div>
        ))}
      </section>

      <div id="final-cta" className="finalCta">
        <a href="#" className="cta">START NOW</a>
      </div>
    </div>
  );
}
