import { useEffect, useRef, useState } from "react";

// ─── DESIGN TOKENS & STYLES ───────────────────────────────────────────────────
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap');

:root {
  --cream: #FAF6EE;
  --cream-2: #F4EDDC;
  --sand: #EADDC1;
  --sand-soft: #F2E8D3;
  --ocean: #1E5470;
  --ocean-light: #4A7C95;
  --ocean-deep: #143A4F;
  --gold: #C9A451;
  --gold-soft: #E3C682;
  --gold-warm: #B58B36;
  --text: #1F2A33;
  --text-muted: #5B6770;
  --text-soft: #8A95A0;
  --white: #FFFFFF;
  --line: rgba(31, 42, 51, 0.08);
  --shadow-sm: 0 2px 12px rgba(20, 58, 79, 0.06);
  --shadow-md: 0 12px 36px rgba(20, 58, 79, 0.10);
  --shadow-lg: 0 24px 60px rgba(20, 58, 79, 0.14);
  --radius-sm: 10px;
  --radius-md: 18px;
  --radius-lg: 28px;
  --ease: cubic-bezier(0.4, 0, 0.2, 1);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--cream);
  color: var(--text);
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-weight: 400;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: var(--cream-2); }
::-webkit-scrollbar-thumb { background: var(--ocean-light); border-radius: 8px; }
::-webkit-scrollbar-thumb:hover { background: var(--ocean); }

::selection { background: rgba(201, 164, 81, 0.3); color: var(--ocean-deep); }

button { font-family: inherit; cursor: pointer; border: none; background: none; }
a { color: inherit; text-decoration: none; }
img { display: block; max-width: 100%; }

/* ─── REUSABLE LAYOUT ─── */
.container { max-width: 1200px; margin: 0 auto; padding: 0 32px; }
.section { padding: 120px 0; position: relative; }
.section-eyebrow {
  display: inline-flex; align-items: center; gap: 10px;
  font-size: 11px; font-weight: 600; letter-spacing: 3px;
  text-transform: uppercase; color: var(--gold-warm);
  margin-bottom: 18px;
}
.section-eyebrow::before {
  content: ''; width: 28px; height: 1px;
  background: var(--gold);
}
.section-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(36px, 5vw, 58px);
  font-weight: 600; line-height: 1.05;
  letter-spacing: -0.5px;
  color: var(--ocean-deep);
  margin-bottom: 20px;
}
.section-title em {
  font-style: italic; font-weight: 500;
  color: var(--gold-warm);
}
.section-subtitle {
  font-size: 17px; color: var(--text-muted);
  max-width: 620px; line-height: 1.7;
  margin-bottom: 64px;
}

/* ─── BUTTONS ─── */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  padding: 16px 30px; min-height: 52px;
  font-size: 14px; font-weight: 600; letter-spacing: 0.3px;
  border-radius: 100px; cursor: pointer;
  transition: transform 220ms var(--ease), box-shadow 220ms var(--ease),
              background 220ms var(--ease), color 220ms var(--ease);
}
.btn-primary {
  background: var(--ocean); color: var(--white);
  box-shadow: 0 8px 24px rgba(30, 84, 112, 0.25);
}
.btn-primary:hover {
  background: var(--ocean-deep);
  transform: translateY(-2px);
  box-shadow: 0 14px 36px rgba(30, 84, 112, 0.32);
}
.btn-primary:active { transform: translateY(0); }
.btn-gold {
  background: linear-gradient(135deg, var(--gold), var(--gold-warm));
  color: var(--white);
  box-shadow: 0 8px 22px rgba(181, 139, 54, 0.28);
}
.btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 34px rgba(181, 139, 54, 0.38);
}
.btn-outline {
  background: transparent;
  color: var(--ocean);
  border: 1.5px solid rgba(30, 84, 112, 0.25);
}
.btn-outline:hover {
  background: rgba(30, 84, 112, 0.05);
  border-color: var(--ocean);
  transform: translateY(-2px);
}
.btn:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 3px;
}

/* ─── NAV ─── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 40px;
  background: rgba(250, 246, 238, 0.78);
  backdrop-filter: saturate(160%) blur(18px);
  -webkit-backdrop-filter: saturate(160%) blur(18px);
  border-bottom: 1px solid transparent;
  transition: padding 240ms var(--ease), background 240ms var(--ease),
              border-color 240ms var(--ease), box-shadow 240ms var(--ease);
}
.nav.scrolled {
  padding: 12px 40px;
  background: rgba(250, 246, 238, 0.92);
  border-bottom-color: var(--line);
  box-shadow: 0 4px 24px rgba(20, 58, 79, 0.06);
}
.nav-logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 24px; font-weight: 600; letter-spacing: -0.3px;
  color: var(--ocean-deep);
  display: flex; align-items: baseline; gap: 6px;
  cursor: pointer;
}
.nav-logo em { font-style: italic; color: var(--gold-warm); font-weight: 500; }
.nav-links {
  display: flex; align-items: center; gap: 36px;
}
.nav-link {
  font-size: 14px; font-weight: 500; color: var(--text-muted);
  position: relative; padding: 6px 0;
  transition: color 220ms var(--ease);
}
.nav-link::after {
  content: ''; position: absolute; left: 0; right: 0; bottom: 0;
  height: 1.5px; background: var(--gold);
  transform: scaleX(0); transform-origin: center;
  transition: transform 240ms var(--ease);
}
.nav-link:hover { color: var(--ocean); }
.nav-link:hover::after { transform: scaleX(1); }
.nav-cta { display: inline-flex; }
.nav-hamburger {
  display: none; flex-direction: column; gap: 5px;
  padding: 10px; min-width: 44px; min-height: 44px;
  align-items: center; justify-content: center;
}
.nav-hamburger span {
  display: block; width: 22px; height: 1.8px;
  background: var(--ocean-deep); border-radius: 2px;
  transition: transform 260ms var(--ease), opacity 220ms var(--ease);
}
.nav-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav-hamburger.open span:nth-child(2) { opacity: 0; }
.nav-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

.mobile-menu {
  position: fixed; top: 72px; left: 0; right: 0; z-index: 95;
  background: rgba(250, 246, 238, 0.98);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--line);
  padding: 24px 32px 32px;
  display: flex; flex-direction: column; gap: 4px;
  transform: translateY(-110%); opacity: 0;
  transition: transform 320ms var(--ease), opacity 240ms var(--ease);
  box-shadow: 0 16px 40px rgba(20, 58, 79, 0.08);
}
.mobile-menu.open { transform: translateY(0); opacity: 1; }
.mobile-menu .nav-link {
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  font-size: 16px;
}
.mobile-menu .btn { margin-top: 16px; width: 100%; }

/* ─── HERO ─── */
.hero {
  position: relative;
  padding: 160px 0 120px;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 15% 20%, rgba(74, 124, 149, 0.12) 0%, transparent 55%),
    radial-gradient(ellipse at 85% 75%, rgba(201, 164, 81, 0.14) 0%, transparent 55%),
    linear-gradient(180deg, var(--cream) 0%, var(--cream-2) 100%);
}
.hero-grid-bg {
  position: absolute; inset: 0;
  background-image: radial-gradient(circle at 1px 1px, rgba(30, 84, 112, 0.06) 1px, transparent 0);
  background-size: 36px 36px;
  pointer-events: none; opacity: 0.7;
}
.hero-waves {
  position: absolute; bottom: -2px; left: 0; right: 0;
  pointer-events: none; line-height: 0;
}
.hero-content {
  position: relative; z-index: 2;
  text-align: center;
  max-width: 880px; margin: 0 auto;
}
.hero-pill {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 8px 18px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(201, 164, 81, 0.3);
  border-radius: 100px;
  font-size: 12px; font-weight: 600; letter-spacing: 2px;
  text-transform: uppercase; color: var(--gold-warm);
  margin-bottom: 32px;
  backdrop-filter: blur(8px);
}
.hero-pill-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--gold); position: relative;
}
.hero-pill-dot::after {
  content: ''; position: absolute; inset: -4px;
  border-radius: 50%; background: var(--gold);
  opacity: 0.4; animation: pulse 2.4s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { transform: scale(0.8); opacity: 0.4; }
  50% { transform: scale(1.4); opacity: 0; }
}
.hero-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(44px, 7vw, 88px);
  font-weight: 600; line-height: 1.02;
  letter-spacing: -1px;
  color: var(--ocean-deep);
  margin-bottom: 24px;
}
.hero-title em {
  font-style: italic; font-weight: 500;
  background: linear-gradient(135deg, var(--ocean), var(--gold-warm));
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero-sub {
  font-size: clamp(16px, 1.8vw, 19px);
  color: var(--text-muted);
  line-height: 1.65;
  max-width: 600px; margin: 0 auto 44px;
}
.hero-buttons {
  display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;
  margin-bottom: 84px;
}
.hero-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  max-width: 920px; margin: 0 auto;
}
.hero-stat {
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(18px);
  border-radius: var(--radius-md);
  padding: 26px 20px;
  box-shadow: var(--shadow-sm);
  transition: transform 280ms var(--ease), box-shadow 280ms var(--ease);
}
.hero-stat:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}
.hero-stat-value {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(28px, 3.4vw, 42px);
  font-weight: 700; line-height: 1;
  color: var(--ocean);
  margin-bottom: 6px;
}
.hero-stat-label {
  font-size: 11px; font-weight: 600; letter-spacing: 1.5px;
  text-transform: uppercase; color: var(--text-muted);
}

/* ─── ABOUT ─── */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px; align-items: center;
}
.about-portrait {
  position: relative;
  aspect-ratio: 3 / 4;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: linear-gradient(135deg, var(--sand), var(--cream-2));
  box-shadow: var(--shadow-lg);
  isolation: isolate;
}
.about-portrait::after {
  content: ''; position: absolute; inset: 0;
  background:
    linear-gradient(180deg, transparent 0%, transparent 55%, rgba(20, 58, 79, 0.35) 100%),
    linear-gradient(160deg, rgba(255, 245, 220, 0.10) 0%, transparent 35%);
  pointer-events: none;
  z-index: 2;
}
.about-portrait-frame {
  content: ''; position: absolute; inset: 14px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: calc(var(--radius-lg) - 12px);
  pointer-events: none;
  z-index: 3;
  mix-blend-mode: overlay;
}
.about-portrait-img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center 18%;
  z-index: 1;
  transition: transform 900ms var(--ease), filter 600ms var(--ease);
  filter: saturate(1.02) contrast(1.02);
}
.about-portrait:hover .about-portrait-img {
  transform: scale(1.04);
}
.about-badge { z-index: 4; }
.about-monogram {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(120px, 18vw, 220px);
  font-style: italic; font-weight: 500;
  color: rgba(30, 84, 112, 0.18);
  letter-spacing: -8px;
}
.about-badge {
  position: absolute; bottom: 24px; left: 24px; z-index: 2;
  padding: 14px 22px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  display: flex; align-items: center; gap: 14px;
}
.about-badge-flag {
  width: 40px; height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--ocean), var(--ocean-light));
  display: flex; align-items: center; justify-content: center;
  color: white;
}
.about-badge-text { line-height: 1.2; }
.about-badge-loc { font-weight: 600; font-size: 14px; color: var(--ocean-deep); }
.about-badge-sub { font-size: 11px; color: var(--text-muted); letter-spacing: 1px; text-transform: uppercase; }

.about-body p {
  font-size: 16px; line-height: 1.8;
  color: var(--text);
  margin-bottom: 18px;
}
.about-body p.lead {
  font-size: 19px; font-weight: 400;
  color: var(--text);
  line-height: 1.7;
}
.about-tags {
  display: flex; flex-wrap: wrap; gap: 10px;
  margin-top: 28px;
}
.about-tag {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 14px;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 100px;
  font-size: 13px; font-weight: 500;
  color: var(--ocean-deep);
  box-shadow: var(--shadow-sm);
}

/* ─── SERVICES ─── */
.services-section { background: var(--sand-soft); }
.services-section::before, .services-section::after {
  content: ''; position: absolute; left: 0; right: 0; height: 80px;
  background: var(--cream); pointer-events: none;
}
.services-section::before {
  top: -1px; clip-path: polygon(0 0, 100% 0, 100% 0, 0 100%);
}
.services-section::after {
  bottom: -1px; clip-path: polygon(0 100%, 100% 0, 100% 100%, 0 100%);
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  position: relative; z-index: 2;
}
.service-card {
  position: relative;
  padding: 38px 32px 32px;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  display: flex; flex-direction: column;
  transition: transform 320ms var(--ease), box-shadow 320ms var(--ease);
}
.service-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}
.service-card-featured {
  background: linear-gradient(180deg, #FFF9EC 0%, var(--white) 65%);
  border-color: rgba(201, 164, 81, 0.4);
}
.service-card-featured::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--gold), var(--gold-soft), var(--gold));
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}
.service-ribbon {
  position: absolute; top: 22px; right: 22px;
  font-size: 10px; font-weight: 700; letter-spacing: 1.5px;
  text-transform: uppercase; color: var(--white);
  padding: 5px 12px;
  background: linear-gradient(135deg, var(--gold), var(--gold-warm));
  border-radius: 100px;
}
.service-icon {
  width: 56px; height: 56px;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(30, 84, 112, 0.10), rgba(74, 124, 149, 0.10));
  display: flex; align-items: center; justify-content: center;
  color: var(--ocean);
  margin-bottom: 24px;
}
.service-card-featured .service-icon {
  background: linear-gradient(135deg, rgba(201, 164, 81, 0.18), rgba(227, 198, 130, 0.16));
  color: var(--gold-warm);
}
.service-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px; font-weight: 700;
  color: var(--ocean-deep);
  margin-bottom: 6px;
}
.service-pricing {
  display: flex; align-items: baseline; gap: 6px;
  margin-bottom: 8px;
}
.service-price {
  font-family: 'Cormorant Garamond', serif;
  font-size: 42px; font-weight: 700;
  color: var(--ocean);
  line-height: 1;
}
.service-card-featured .service-price { color: var(--gold-warm); }
.service-price-suffix {
  font-size: 14px; color: var(--text-muted); font-weight: 500;
}
.service-tagline {
  font-size: 13px; color: var(--text-muted);
  margin-bottom: 26px; min-height: 22px;
}
.service-features {
  list-style: none; padding: 0;
  display: flex; flex-direction: column; gap: 12px;
  margin-bottom: 32px; flex: 1;
}
.service-features li {
  display: flex; align-items: flex-start; gap: 12px;
  font-size: 14.5px; color: var(--text);
  line-height: 1.55;
}
.service-features li svg {
  flex-shrink: 0; margin-top: 3px;
  color: var(--gold-warm);
}
.service-cta {
  width: 100%;
}

/* ─── HOW IT WORKS ─── */
.steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.steps::before {
  content: '';
  position: absolute;
  top: 36px; left: 12%; right: 12%; height: 1.5px;
  background: linear-gradient(90deg,
    transparent, var(--gold) 15%, var(--gold) 85%, transparent);
  z-index: 0;
}
.step {
  position: relative; z-index: 1;
  text-align: center;
  padding: 0 8px;
}
.step-circle {
  width: 72px; height: 72px;
  border-radius: 50%;
  margin: 0 auto 22px;
  background: var(--white);
  border: 1.5px solid var(--sand);
  display: flex; align-items: center; justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px; font-weight: 700;
  color: var(--gold-warm);
  box-shadow: var(--shadow-sm);
  transition: transform 280ms var(--ease), border-color 280ms var(--ease);
}
.step:hover .step-circle {
  transform: translateY(-3px);
  border-color: var(--gold);
}
.step-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px; font-weight: 600;
  color: var(--ocean-deep);
  margin-bottom: 6px;
}
.step-desc {
  font-size: 14px; color: var(--text-muted);
  line-height: 1.6;
}

/* ─── WHY ME ─── */
.why-section {
  background: linear-gradient(180deg, var(--cream) 0%, var(--cream-2) 100%);
  position: relative; overflow: hidden;
}
.why-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  max-width: 940px;
  margin: 0 auto;
}
.why-card {
  display: flex; align-items: flex-start; gap: 20px;
  padding: 28px 28px;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  transition: transform 280ms var(--ease), box-shadow 280ms var(--ease);
}
.why-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}
.why-icon {
  flex-shrink: 0;
  width: 48px; height: 48px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(30, 84, 112, 0.08), rgba(201, 164, 81, 0.10));
  display: flex; align-items: center; justify-content: center;
  color: var(--ocean);
}
.why-text h4 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 22px; font-weight: 600;
  color: var(--ocean-deep);
  margin-bottom: 6px;
}
.why-text p {
  font-size: 14.5px; color: var(--text-muted);
  line-height: 1.65;
}

/* ─── CONTACT ─── */
.contact-section {
  background:
    radial-gradient(ellipse at 20% 0%, rgba(74, 124, 149, 0.10) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 100%, rgba(201, 164, 81, 0.10) 0%, transparent 50%),
    var(--cream);
}
.contact-grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 56px;
  align-items: start;
}
.contact-info-card {
  padding: 38px 32px;
  background: var(--white);
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  box-shadow: var(--shadow-md);
}
.contact-info-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px; font-weight: 600;
  color: var(--ocean-deep);
  margin-bottom: 10px;
}
.contact-info-sub {
  font-size: 14.5px; color: var(--text-muted);
  line-height: 1.65; margin-bottom: 28px;
}
.contact-list {
  display: flex; flex-direction: column; gap: 4px;
  margin-bottom: 28px;
}
.contact-item {
  display: flex; align-items: center; gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  transition: padding 200ms var(--ease);
}
.contact-item:last-child { border-bottom: none; }
.contact-item:hover { padding-left: 4px; }
.contact-item-icon {
  flex-shrink: 0;
  width: 42px; height: 42px;
  border-radius: 12px;
  background: rgba(30, 84, 112, 0.08);
  display: flex; align-items: center; justify-content: center;
  color: var(--ocean);
}
.contact-item-label {
  font-size: 11px; font-weight: 600; letter-spacing: 1.5px;
  text-transform: uppercase; color: var(--text-muted);
  margin-bottom: 2px;
}
.contact-item-value {
  font-size: 15px; font-weight: 500; color: var(--ocean-deep);
}
.contact-socials {
  display: flex; gap: 10px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}
.social-btn {
  width: 44px; height: 44px;
  border-radius: 12px;
  background: var(--cream-2);
  display: flex; align-items: center; justify-content: center;
  color: var(--ocean);
  transition: transform 220ms var(--ease), background 220ms var(--ease), color 220ms var(--ease);
}
.social-btn:hover {
  transform: translateY(-3px);
  background: var(--ocean);
  color: var(--white);
}

.contact-form {
  padding: 40px;
  background: var(--white);
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  box-shadow: var(--shadow-md);
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}
.form-field { margin-bottom: 16px; }
.form-label {
  display: block;
  font-size: 12px; font-weight: 600; letter-spacing: 1.2px;
  text-transform: uppercase; color: var(--ocean-deep);
  margin-bottom: 8px;
}
.form-input, .form-textarea {
  width: 100%;
  padding: 14px 16px; min-height: 50px;
  background: var(--cream);
  border: 1.5px solid var(--line);
  border-radius: 12px;
  font-family: 'Inter', sans-serif;
  font-size: 15px; color: var(--text);
  transition: border-color 200ms var(--ease), background 200ms var(--ease),
              box-shadow 200ms var(--ease);
}
.form-textarea {
  min-height: 130px; resize: vertical; line-height: 1.6;
}
.form-input:focus, .form-textarea:focus {
  outline: none;
  border-color: var(--ocean);
  background: var(--white);
  box-shadow: 0 0 0 4px rgba(30, 84, 112, 0.10);
}
.form-input::placeholder, .form-textarea::placeholder { color: var(--text-soft); }
.form-submit { margin-top: 8px; width: 100%; }
.form-status {
  margin-top: 16px;
  padding: 12px 16px;
  font-size: 14px; color: var(--ocean-deep);
  background: rgba(74, 124, 149, 0.10);
  border: 1px solid rgba(30, 84, 112, 0.18);
  border-radius: 12px;
  text-align: center;
  font-weight: 500;
  line-height: 1.5;
}
.form-status-error {
  color: #8B2A2A;
  background: rgba(180, 60, 60, 0.08);
  border-color: rgba(180, 60, 60, 0.22);
}
.btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: var(--shadow-sm) !important;
}

/* ─── FOOTER ─── */
.footer {
  background: linear-gradient(135deg, var(--ocean-deep), var(--ocean));
  color: rgba(255, 255, 255, 0.75);
  padding: 72px 32px 36px;
  text-align: center;
  position: relative;
}
.footer-logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 38px; font-weight: 600; font-style: italic;
  color: var(--white);
  margin-bottom: 8px;
}
.footer-logo span { color: var(--gold-soft); }
.footer-tag {
  font-size: 12px; letter-spacing: 2.5px;
  text-transform: uppercase; font-weight: 500;
  color: rgba(255, 255, 255, 0.55);
  margin-bottom: 36px;
}
.footer-socials {
  display: flex; justify-content: center; gap: 14px;
  margin-bottom: 36px;
}
.footer-social {
  width: 44px; height: 44px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  display: flex; align-items: center; justify-content: center;
  color: rgba(255, 255, 255, 0.85);
  transition: background 220ms var(--ease), transform 220ms var(--ease),
              color 220ms var(--ease);
}
.footer-social:hover {
  background: var(--gold);
  color: var(--ocean-deep);
  transform: translateY(-3px);
}
.footer-divider {
  height: 1px; max-width: 360px; margin: 0 auto 28px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.18), transparent);
}
.footer-copy {
  font-size: 12px; letter-spacing: 0.8px;
  color: rgba(255, 255, 255, 0.45);
}

/* ─── REVEAL ON SCROLL ─── */
.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 760ms var(--ease), transform 760ms var(--ease);
  will-change: opacity, transform;
}
.reveal.in-view {
  opacity: 1;
  transform: translateY(0);
}
.reveal-delay-1 { transition-delay: 80ms; }
.reveal-delay-2 { transition-delay: 160ms; }
.reveal-delay-3 { transition-delay: 240ms; }
.reveal-delay-4 { transition-delay: 320ms; }

@media (prefers-reduced-motion: reduce) {
  .reveal, .reveal.in-view {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
  html { scroll-behavior: auto; }
}

/* ─── RESPONSIVE ─── */
@media (max-width: 980px) {
  .about-grid { grid-template-columns: 1fr; gap: 48px; }
  .about-portrait { max-width: 460px; margin: 0 auto; }
  .services-grid { grid-template-columns: 1fr; gap: 18px; max-width: 480px; margin: 0 auto; }
  .steps { grid-template-columns: repeat(2, 1fr); gap: 36px 24px; }
  .steps::before { display: none; }
  .why-grid { grid-template-columns: 1fr; }
  .contact-grid { grid-template-columns: 1fr; gap: 28px; }
}

@media (max-width: 720px) {
  .nav { padding: 14px 20px; }
  .nav.scrolled { padding: 10px 20px; }
  .nav-links { display: none; }
  .nav-cta.desktop-only { display: none; }
  .nav-hamburger { display: flex; }
  .container { padding: 0 20px; }
  .section { padding: 80px 0; }
  .hero { padding: 130px 0 90px; }
  .hero-stats { grid-template-columns: repeat(2, 1fr); gap: 14px; }
  .hero-stat { padding: 20px 14px; }
  .hero-buttons { flex-direction: column; align-items: stretch; gap: 12px; }
  .hero-buttons .btn { width: 100%; }
  .form-row { grid-template-columns: 1fr; gap: 0; margin-bottom: 0; }
  .contact-form { padding: 28px 22px; }
  .contact-info-card { padding: 28px 22px; }
  .footer { padding: 56px 20px 28px; }
  .footer-logo { font-size: 32px; }
  .section-subtitle { margin-bottom: 44px; }
}

@media (max-width: 420px) {
  .hero-stats { grid-template-columns: 1fr 1fr; }
  .step-circle { width: 60px; height: 60px; font-size: 22px; }
}
`;

// ─── SVG ICONS ────────────────────────────────────────────────────────────────
const Icon = {
  Check: (p) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Arrow: (p) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Mail: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M3.5 7l8.5 6 8.5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Phone: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M5 4.5C5 4 5.4 3.5 6 3.5h2.5c.5 0 .9.3 1 .8l1 4c.1.5-.1 1-.5 1.2L8 10.5c1 2.5 3 4.5 5.5 5.5l1-2c.2-.4.7-.6 1.2-.5l4 1c.5.1.8.5.8 1V18c0 .6-.5 1-1 1A14.5 14.5 0 015 4.5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  ),
  Instagram: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8"/>
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor"/>
    </svg>
  ),
  LinkedIn: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M7 10v7M7 7.5v.01M11 17v-4.5a2.5 2.5 0 015 0V17M11 10v7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  Globe: (p) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M3 12h18M12 3a13.5 13.5 0 010 18M12 3a13.5 13.5 0 000 18" stroke="currentColor" strokeWidth="1.8"/>
    </svg>
  ),
  Sparkle: (p) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  Chat: (p) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M4 6.5C4 5.7 4.7 5 5.5 5h13c.8 0 1.5.7 1.5 1.5v9c0 .8-.7 1.5-1.5 1.5H10l-4 3v-3H5.5C4.7 17 4 16.3 4 15.5v-9z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  ),
  Lightning: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  ),
  Handshake: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M3 12l3-3 4 3 2-2 4 3 5-3M9 12l2 2M14 13l-2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Pin: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8"/>
    </svg>
  ),
  Tag: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...p}>
      <path d="M3 12V4h8l10 10-8 8L3 12z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      <circle cx="8" cy="9" r="1.4" fill="currentColor"/>
    </svg>
  ),
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

const HERO_STATS = [
  { value: "5+", label: "Years Experience" },
  { value: "17", label: "Years Old" },
  { value: "48hr", label: "Turnaround" },
  { value: "100%", label: "Satisfaction" },
];

const SERVICES = [
  {
    name: "Standard Website",
    price: "$500",
    suffix: "one-time",
    tagline: "Own it forever. No surprises.",
    icon: <Icon.Globe />,
    features: [
      "Custom-built, designed around your business",
      "Fully responsive on phone, tablet, and desktop",
      "No hidden fees, no taxes, no recurring charges",
      "Delivered in 48 hours from approval",
    ],
    cta: "Start a Project",
  },
  {
    name: "Premium Package",
    price: "$500",
    suffix: "+ $50/mo",
    tagline: "Set it and forget it — we handle the rest.",
    icon: <Icon.Sparkle />,
    featured: true,
    ribbon: "Most Popular",
    features: [
      "Everything in the Standard Website",
      "Unlimited updates and content changes — forever",
      "New products, services, and announcements added for you",
      "Priority support — text or email, get a real reply",
    ],
    cta: "Get Premium",
  },
  {
    name: "Free Consultation",
    price: "$0",
    suffix: "no obligation",
    tagline: "An honest look at your business.",
    icon: <Icon.Chat />,
    features: [
      "I'll review your current site (or lack of one)",
      "Plain-English breakdown of what you actually need",
      "No pressure, no upsell, no sales pitch",
      "30 minutes that could save you thousands",
    ],
    cta: "Book a Call",
  },
];

const STEPS = [
  { n: "01", name: "Reach Out", desc: "Send a message or give me a call. We'll figure out what you need over a quick conversation." },
  { n: "02", name: "We Plan It", desc: "I sketch out a simple plan — pages, look, copy. You approve before anything gets built." },
  { n: "03", name: "I Build It", desc: "I design and code your site from scratch. You'll see drafts and we'll fine-tune together." },
  { n: "04", name: "Goes Live", desc: "We hit publish. Your business is online — and I'm still here if you need anything after." },
];

const WHY = [
  {
    icon: <Icon.Lightning />,
    title: "Fast Turnaround",
    body: "Most sites are live within 48 hours of approval. No agency timelines, no endless waiting.",
  },
  {
    icon: <Icon.Handshake />,
    title: "Direct Communication",
    body: "You talk to me — not a project manager, not a sales team. One person, one phone number.",
  },
  {
    icon: <Icon.Pin />,
    title: "Local to Long Island",
    body: "Based in Plainview. I know the area, the businesses, and what works for the people who live here.",
  },
  {
    icon: <Icon.Tag />,
    title: "Honest Pricing",
    body: "$500 flat. No hidden fees, no inflated retainers. Built for small businesses, not enterprise budgets.",
  },
];

// ─── REVEAL HOOK ──────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [formError, setFormError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);

  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFormStatus("");
    setFormError(false);

    const data = new FormData(formRef.current);
    const name = data.get("name") || "";
    const business = data.get("business") || "";
    const phone = data.get("phone") || "";
    const payload = {
      name,
      email: data.get("email") || "",
      phone,
      business,
      message: data.get("message") || "",
      _subject: `New inquiry from ${name}${business ? ` (${business})` : ""}`,
      _template: "table",
      _captcha: "false",
    };

    try {
      const res = await fetch("https://formsubmit.co/ajax/kutinzach@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Network");
      setFormStatus("Thanks! Your message is on its way — I'll get back to you the same day.");
      formRef.current.reset();
    } catch (err) {
      setFormError(true);
      setFormStatus("Couldn't send right now. Please email kutinzach@gmail.com directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <style>{STYLES}</style>

      {/* ─── NAVIGATION ─── */}
      <nav className={"nav" + (scrolled ? " scrolled" : "")} aria-label="Primary">
        <button className="nav-logo" onClick={() => scrollTo("hero")} aria-label="Zachary Kutin — home">
          Zachary <em>Kutin</em>
        </button>
        <div className="nav-links">
          {NAV_LINKS.map((l) => (
            <button key={l.id} className="nav-link" onClick={() => scrollTo(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
        <button
          className="btn btn-gold nav-cta desktop-only"
          onClick={() => scrollTo("contact")}
        >
          Get a Free Quote
        </button>
        <button
          className={"nav-hamburger" + (menuOpen ? " open" : "")}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={"mobile-menu" + (menuOpen ? " open" : "")} aria-hidden={!menuOpen}>
        {NAV_LINKS.map((l) => (
          <button key={l.id} className="nav-link" onClick={() => scrollTo(l.id)}>
            {l.label}
          </button>
        ))}
        <button className="btn btn-gold" onClick={() => scrollTo("contact")}>
          Get a Free Quote
        </button>
      </div>

      {/* ─── HERO ─── */}
      <section className="hero" id="hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container">
          <div className="hero-content">
            <div className="hero-pill reveal">
              <span className="hero-pill-dot" />
              Now Booking · Long Island
            </div>
            <h1 className="hero-title reveal reveal-delay-1">
              Websites that bring <em>local customers</em> through your door.
            </h1>
            <p className="hero-sub reveal reveal-delay-2">
              I build clean, fast, hand-crafted websites for small businesses on Long Island —
              the kind that actually show up on Google, look great on a phone, and make people
              want to call you.
            </p>
            <div className="hero-buttons reveal reveal-delay-3">
              <button className="btn btn-gold" onClick={() => scrollTo("services")}>
                View Services <Icon.Arrow />
              </button>
              <button className="btn btn-outline" onClick={() => scrollTo("contact")}>
                Get a Free Quote
              </button>
            </div>
            <div className="hero-stats">
              {HERO_STATS.map((s, i) => (
                <div key={s.label} className={`hero-stat reveal reveal-delay-${i + 1}`}>
                  <div className="hero-stat-value">{s.value}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-waves" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: "100%", height: 110 }}>
            <path d="M0,60 C240,100 480,20 720,50 C960,80 1200,30 1440,60 L1440,120 L0,120 Z" fill="rgba(74,124,149,0.10)" />
            <path d="M0,80 C200,50 440,110 720,80 C1000,50 1240,100 1440,80 L1440,120 L0,120 Z" fill="rgba(201,164,81,0.10)" />
          </svg>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-portrait reveal">
              <div className="about-monogram" aria-hidden="true">ZK</div>
              <img
                className="about-portrait-img"
                src="/portrait.jpg"
                alt="Zachary Kutin"
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
              <div className="about-portrait-frame" aria-hidden="true" />
              <div className="about-badge">
                <div className="about-badge-flag">
                  <Icon.Pin />
                </div>
                <div className="about-badge-text">
                  <div className="about-badge-loc">Plainview, NY</div>
                  <div className="about-badge-sub">Long Island</div>
                </div>
              </div>
            </div>
            <div className="about-body reveal reveal-delay-1">
              <div className="section-eyebrow">About Me</div>
              <h2 className="section-title">
                Hey, I'm <em>Zach</em>.
              </h2>
              <p className="lead">
                I'm 17, a junior in high school in Plainview, and I've been writing code
                since I was twelve. What started as a hobby turned into something I take
                seriously — and I love that I get to use it to help local businesses look
                as good online as they do in person.
              </p>
              <p>
                I'm part of my school's MBA program, where I picked up the business side of
                things, and I'm certified in Excel, Microsoft Word, PowerPoint, and Web
                Development. When I'm not at a screen, I'm playing lacrosse, football,
                soccer, or basketball — and I'm a blue belt in Jiu-Jitsu. I also "play" golf,
                if you count repeatedly losing arguments with the tee box.
              </p>
              <div className="about-tags">
                <span className="about-tag"><Icon.Check /> 5+ Years Coding</span>
                <span className="about-tag"><Icon.Check /> MBA Program</span>
                <span className="about-tag"><Icon.Check /> Certified Web Dev</span>
                <span className="about-tag"><Icon.Check /> BJJ Blue Belt</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="section services-section" id="services">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 64px" }}>
            <div className="section-eyebrow reveal" style={{ marginBottom: 14 }}>What You Get</div>
            <h2 className="section-title reveal reveal-delay-1">
              Honest pricing. <em>Real value.</em>
            </h2>
            <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto" }}>
              Pick the option that fits where your business is right now. You can always
              upgrade later — no contracts, no pressure.
            </p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <div
                key={s.name}
                className={"service-card reveal reveal-delay-" + (i + 1) + (s.featured ? " service-card-featured" : "")}
              >
                {s.ribbon && <div className="service-ribbon">{s.ribbon}</div>}
                <div className="service-icon">{s.icon}</div>
                <h3 className="service-name">{s.name}</h3>
                <div className="service-pricing">
                  <span className="service-price">{s.price}</span>
                  <span className="service-price-suffix">{s.suffix}</span>
                </div>
                <div className="service-tagline">{s.tagline}</div>
                <ul className="service-features">
                  {s.features.map((f) => (
                    <li key={f}><Icon.Check /><span>{f}</span></li>
                  ))}
                </ul>
                <button
                  className={"btn service-cta " + (s.featured ? "btn-gold" : "btn-primary")}
                  onClick={() => scrollTo("contact")}
                >
                  {s.cta} <Icon.Arrow />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS / HOW IT WORKS ─── */}
      <section className="section" id="process">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 72px" }}>
            <div className="section-eyebrow reveal" style={{ marginBottom: 14 }}>How It Works</div>
            <h2 className="section-title reveal reveal-delay-1">
              Four steps. <em>Zero stress.</em>
            </h2>
            <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto" }}>
              You don't need to know what a domain is, what hosting means, or what
              "responsive" stands for. That's my job. Here's all you have to do.
            </p>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div key={s.n} className={"step reveal reveal-delay-" + (i + 1)}>
                <div className="step-circle">{s.n}</div>
                <div className="step-name">{s.name}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE ME ─── */}
      <section className="section why-section" id="why">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 56px" }}>
            <div className="section-eyebrow reveal" style={{ marginBottom: 14 }}>Why Choose Me</div>
            <h2 className="section-title reveal reveal-delay-1">
              Built for <em>small businesses</em>.
            </h2>
            <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto" }}>
              Big agencies are slow and expensive. Cookie-cutter site builders look like
              everyone else's. Here's the middle ground — fast, personal, and made for you.
            </p>
          </div>
          <div className="why-grid">
            {WHY.map((w, i) => (
              <div key={w.title} className={"why-card reveal reveal-delay-" + (i + 1)}>
                <div className="why-icon">{w.icon}</div>
                <div className="why-text">
                  <h4>{w.title}</h4>
                  <p>{w.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section className="section contact-section" id="contact">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 64px" }}>
            <div className="section-eyebrow reveal" style={{ marginBottom: 14 }}>Get In Touch</div>
            <h2 className="section-title reveal reveal-delay-1">
              Let's build <em>something good</em>.
            </h2>
            <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto" }}>
              Tell me about your business and what you're looking for. I'll get back to you
              the same day, usually within a couple of hours.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-card reveal">
              <div className="contact-info-title">Reach me directly</div>
              <div className="contact-info-sub">
                The fastest way to start is a quick text or call. I'd rather hear about
                your business than answer a form.
              </div>

              <div className="contact-list">
                <a className="contact-item" href="mailto:kutinzach@gmail.com">
                  <div className="contact-item-icon"><Icon.Mail /></div>
                  <div>
                    <div className="contact-item-label">Email</div>
                    <div className="contact-item-value">kutinzach@gmail.com</div>
                  </div>
                </a>
                <a className="contact-item" href="tel:+15166997009">
                  <div className="contact-item-icon"><Icon.Phone /></div>
                  <div>
                    <div className="contact-item-label">Phone</div>
                    <div className="contact-item-value">(516) 699-7009</div>
                  </div>
                </a>
                <a
                  className="contact-item"
                  href="https://instagram.com/zachkutin"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="contact-item-icon"><Icon.Instagram /></div>
                  <div>
                    <div className="contact-item-label">Instagram</div>
                    <div className="contact-item-value">@zachkutin</div>
                  </div>
                </a>
                <a
                  className="contact-item"
                  href="https://www.linkedin.com/in/zachary-kutin-354329406"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="contact-item-icon"><Icon.LinkedIn /></div>
                  <div>
                    <div className="contact-item-label">LinkedIn</div>
                    <div className="contact-item-value">Zachary Kutin</div>
                  </div>
                </a>
              </div>

              <div className="contact-socials">
                <a
                  className="social-btn"
                  href="https://instagram.com/zachkutin"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                ><Icon.Instagram /></a>
                <a
                  className="social-btn"
                  href="https://www.linkedin.com/in/zachary-kutin-354329406"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                ><Icon.LinkedIn /></a>
                <a
                  className="social-btn"
                  href="mailto:kutinzach@gmail.com"
                  aria-label="Email"
                ><Icon.Mail /></a>
              </div>
            </div>

            <form
              className="contact-form reveal reveal-delay-1"
              ref={formRef}
              onSubmit={onSubmit}
              noValidate
            >
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input className="form-input" id="name" name="name" type="text" placeholder="Jane Smith" required />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input className="form-input" id="email" name="email" type="email" placeholder="jane@business.com" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="business">Business Name</label>
                  <input className="form-input" id="business" name="business" type="text" placeholder="Jane's Bakery" />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input
                    className="form-input"
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(516) 123-4567"
                    required
                  />
                </div>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="message">Tell me about your project</label>
                <textarea
                  className="form-textarea"
                  id="message"
                  name="message"
                  placeholder="I run a bakery in Syosset and I'm finally ready to get a real website…"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary form-submit"
                disabled={submitting}
                aria-busy={submitting}
              >
                {submitting ? "Sending…" : (<>Send Message <Icon.Arrow /></>)}
              </button>
              {formStatus && (
                <div
                  className={"form-status" + (formError ? " form-status-error" : "")}
                  role={formError ? "alert" : "status"}
                >
                  {formStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="footer">
        <div className="footer-logo">Zachary <span>Kutin</span></div>
        <div className="footer-tag">Websites · Long Island, NY</div>
        <div className="footer-socials">
          <a
            className="footer-social"
            href="https://instagram.com/zachkutin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          ><Icon.Instagram /></a>
          <a
            className="footer-social"
            href="https://www.linkedin.com/in/zachary-kutin-354329406"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          ><Icon.LinkedIn /></a>
          <a
            className="footer-social"
            href="mailto:kutinzach@gmail.com"
            aria-label="Email"
          ><Icon.Mail /></a>
          <a
            className="footer-social"
            href="tel:+15166997009"
            aria-label="Phone"
          ><Icon.Phone /></a>
        </div>
        <div className="footer-divider" />
        <div className="footer-copy">
          © {new Date().getFullYear()} Zachary Kutin. All rights reserved. Made on Long Island.
        </div>
      </footer>
    </>
  );
}
