"use client";

import { useState, useEffect, useRef } from "react";

// ─── CONFIG ───────────────────────────────────────────────
const TG_LINK = "https://t.me/YOUR_TELEGRAM_GROUP"; // ← عوضش کن

// ─── STYLES (injected once) ────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap');

  :root {
    --bg:      #06090d;
    --bg2:     #0a0f16;
    --surface: #0f1720;
    --surface2:#141f2a;
    --border:  #1a2b3c;
    --border2: #243444;
    --accent:  #00c8f8;
    --accent2: #00e887;
    --orange:  #ff7a40;
    --text:    #ddeeff;
    --text2:   #6a8da8;
    --text3:   #3a5568;
    --mono:    'Space Mono', monospace;
    --sans:    'DM Sans', sans-serif;
  }

  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
  html { scroll-behavior:smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    overflow-x: hidden;
    line-height: 1.6;
  }

  /* grid bg */
  .ca-root::before {
    content:''; position:fixed; inset:0;
    background-image:
      linear-gradient(rgba(0,200,248,.022) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,200,248,.022) 1px, transparent 1px);
    background-size: 56px 56px;
    pointer-events:none; z-index:0;
  }
  .ca-root::after {
    content:''; position:fixed;
    width:700px; height:700px; top:-250px; right:-200px;
    background: radial-gradient(circle, rgba(0,200,248,.055) 0%, transparent 70%);
    pointer-events:none; z-index:0;
  }

  /* NAV */
  .ca-nav {
    position:fixed; top:0; left:0; right:0; z-index:200;
    display:flex; align-items:center; justify-content:space-between;
    padding:.9rem 3rem;
    background: rgba(6,9,13,.9);
    backdrop-filter: blur(24px);
    border-bottom: 1px solid var(--border);
  }
  .ca-logo { display:flex; align-items:center; gap:.7rem; cursor:pointer; }
  .ca-logo-mark {
    width:34px; height:34px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius:8px; display:flex; align-items:center; justify-content:center;
    font-family:var(--mono); font-size:.85rem; font-weight:700; color:#06090d;
  }
  .ca-logo-name { font-family:var(--mono); font-weight:700; font-size:1.05rem; letter-spacing:-.02em; }
  .ca-nav-links { display:flex; align-items:center; gap:.2rem; list-style:none; }
  .ca-nav-links a {
    color:var(--text2); text-decoration:none; font-size:.84rem;
    padding:.45rem .9rem; border-radius:6px; transition:all .2s; cursor:pointer;
  }
  .ca-nav-links a:hover, .ca-nav-links a.active { color:var(--accent); background:rgba(0,200,248,.07); }
  .ca-nav-cta {
    background:var(--accent) !important; color:#06090d !important;
    font-weight:700 !important; border-radius:7px !important;
  }
  .ca-nav-cta:hover {
    background:var(--accent2) !important;
    box-shadow:0 4px 22px rgba(0,200,248,.28) !important;
    transform:translateY(-1px);
  }

  /* LAYOUT */
  .ca-page { min-height:100vh; padding-top:64px; position:relative; z-index:1; }
  .ca-container { max-width:1160px; margin:0 auto; padding:0 3rem; }
  .ca-section { padding:5.5rem 0; }
  .ca-tag {
    font-family:var(--mono); font-size:.67rem; letter-spacing:.16em;
    text-transform:uppercase; color:var(--accent); margin-bottom:.9rem;
  }
  .ca-h2 { font-size:2.05rem; font-weight:700; letter-spacing:-.025em; line-height:1.2; margin-bottom:1rem; }
  .ca-lead { color:var(--text2); font-size:.98rem; line-height:1.74; max-width:520px; }

  /* BUTTONS */
  .ca-btn {
    display:inline-flex; align-items:center; gap:.5rem;
    padding:.82rem 1.85rem; border-radius:8px; font-size:.87rem;
    font-weight:600; cursor:pointer; border:none; transition:all .22s;
    font-family:var(--sans); text-decoration:none;
  }
  .ca-btn-primary { background:var(--accent); color:#06090d; }
  .ca-btn-primary:hover { background:var(--accent2); transform:translateY(-2px); box-shadow:0 10px 30px rgba(0,200,248,.28); }
  .ca-btn-outline { background:transparent; color:var(--text); border:1px solid var(--border2); }
  .ca-btn-outline:hover { border-color:var(--accent); color:var(--accent); transform:translateY(-2px); }

  /* BADGE */
  .ca-badge {
    display:inline-flex; align-items:center; gap:.55rem;
    background:rgba(0,200,248,.07); border:1px solid rgba(0,200,248,.18);
    border-radius:100px; padding:.36rem .95rem; font-size:.7rem;
    color:var(--accent); font-family:var(--mono); margin-bottom:1.6rem;
    animation: badge-glow 3s ease-in-out infinite;
  }
  @keyframes badge-glow {
    0%,100%{border-color:rgba(0,200,248,.18)}
    50%{border-color:rgba(0,200,248,.5);box-shadow:0 0 18px rgba(0,200,248,.1)}
  }
  .ca-bdot {
    width:6px; height:6px; background:var(--accent2); border-radius:50%;
    animation: blink 1.6s ease-in-out infinite;
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.15} }

  /* ── HOME ── */
  .ca-hero {
    display:grid; grid-template-columns:1fr 1fr; gap:4rem;
    align-items:center; padding:7rem 0 5rem;
  }
  .ca-h1 { font-size:3.3rem; font-weight:700; letter-spacing:-.035em; line-height:1.08; margin-bottom:1.4rem; }
  .ca-grad {
    background: linear-gradient(125deg,var(--accent) 0%,var(--accent2) 55%,var(--accent) 100%);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    background-clip:text; background-size:200%;
    animation: shimmer 5s linear infinite;
  }
  @keyframes shimmer { 0%{background-position:0%} 100%{background-position:200%} }
  .ca-hero-desc { color:var(--text2); font-size:1rem; line-height:1.74; margin-bottom:2.4rem; }
  .ca-hero-btns { display:flex; gap:1rem; flex-wrap:wrap; margin-bottom:2.5rem; }
  .ca-pills { display:flex; flex-wrap:wrap; gap:.42rem; }
  .ca-pill {
    background:var(--surface); border:1px solid var(--border); border-radius:100px;
    padding:.28rem .82rem; font-size:.7rem; color:var(--text2); font-family:var(--mono); transition:all .2s;
  }
  .ca-pill:hover { border-color:var(--accent); color:var(--accent); }

  /* code card */
  .ca-code-card {
    background:var(--surface); border:1px solid var(--border);
    border-radius:14px; overflow:hidden; box-shadow:0 24px 64px rgba(0,0,0,.5);
  }
  .ca-code-bar {
    display:flex; align-items:center; gap:.52rem;
    padding:.72rem 1rem; background:rgba(255,255,255,.025);
    border-bottom:1px solid var(--border);
  }
  .ca-dot { width:10px; height:10px; border-radius:50%; }
  .ca-code-file { font-family:var(--mono); font-size:.7rem; color:var(--text3); margin-right:auto; }
  .ca-code-body {
    padding:1.4rem 1.35rem; font-family:var(--mono); font-size:.76rem;
    line-height:1.9; color:#8bb8cc; overflow-x:auto;
  }
  .kw{color:#c792ea} .str{color:#f9c859} .cm{color:#4a6278}
  .fn{color:var(--accent)} .ok{color:var(--accent2)} .nm{color:var(--orange)}

  /* stats */
  .ca-stats {
    display:grid; grid-template-columns:repeat(4,1fr);
    border:1px solid var(--border); border-radius:13px;
    overflow:hidden; background:var(--border); gap:1px; margin:0 0 5rem;
  }
  .ca-stat { background:var(--bg2); padding:1.85rem 1.4rem; text-align:center; }
  .ca-stat-val { font-family:var(--mono); font-size:1.95rem; font-weight:700; color:var(--accent); display:block; margin-bottom:.3rem; }
  .ca-stat-key { font-size:.76rem; color:var(--text2); }

  /* features */
  .ca-features { display:grid; grid-template-columns:repeat(3,1fr); gap:1.35rem; margin-top:3rem; }
  .ca-feat {
    background:var(--surface); border:1px solid var(--border);
    border-radius:12px; padding:1.65rem; transition:all .28s;
    position:relative; overflow:hidden;
    opacity:0; transform:translateY(18px); transition:opacity .45s ease, transform .45s ease, border-color .28s, box-shadow .28s;
  }
  .ca-feat.visible { opacity:1; transform:translateY(0); }
  .ca-feat::after {
    content:''; position:absolute; top:0; left:0; right:0; height:1px;
    background:linear-gradient(90deg,transparent,var(--accent),transparent);
    opacity:0; transition:opacity .28s;
  }
  .ca-feat:hover { border-color:rgba(0,200,248,.28); transform:translateY(-4px); box-shadow:0 20px 44px rgba(0,0,0,.35); }
  .ca-feat:hover::after { opacity:1; }
  .ca-feat-icon {
    width:40px; height:40px; background:rgba(0,200,248,.07);
    border-radius:9px; display:flex; align-items:center; justify-content:center;
    font-size:1.2rem; margin-bottom:1.1rem;
  }
  .ca-feat-title { font-size:.9rem; font-weight:700; margin-bottom:.45rem; }
  .ca-feat-desc { font-size:.79rem; color:var(--text2); line-height:1.65; }

  /* sources */
  .ca-sources { display:flex; flex-wrap:wrap; gap:.55rem; margin-top:2rem; }
  .ca-chip {
    background:var(--surface2); border:1px solid var(--border);
    border-radius:8px; padding:.38rem .95rem; font-size:.74rem;
    color:var(--text2); transition:all .2s; cursor:default;
  }
  .ca-chip:hover { border-color:var(--accent2); color:var(--accent2); }

  /* ── PRICING ── */
  .ca-plans { display:grid; grid-template-columns:1fr 1fr; gap:1.7rem; margin-top:3.5rem; max-width:760px; }
  .ca-plan {
    background:var(--surface); border:1px solid var(--border);
    border-radius:16px; padding:2.2rem; position:relative; transition:all .28s;
    opacity:0; transform:translateY(18px);
  }
  .ca-plan.visible { opacity:1; transform:translateY(0); }
  .ca-plan.featured { border-color:var(--accent); box-shadow:0 0 50px rgba(0,200,248,.09); }
  .ca-plan:hover { transform:translateY(-6px); box-shadow:0 28px 56px rgba(0,0,0,.4); }
  .ca-pop {
    position:absolute; top:-1px; left:50%; transform:translateX(-50%);
    background:var(--accent); color:#06090d; font-family:var(--mono);
    font-size:.63rem; font-weight:700; padding:.27rem 1.1rem;
    border-radius:0 0 8px 8px; letter-spacing:.06em;
  }
  .ca-plan-tier { font-family:var(--mono); font-size:.7rem; color:var(--accent); letter-spacing:.12em; margin-bottom:.8rem; }
  .ca-plan-price { font-family:var(--mono); font-size:2.5rem; font-weight:700; margin-bottom:.22rem; }
  .ca-plan-price sub { font-size:.95rem; color:var(--text2); font-weight:400; }
  .ca-plan-cycle { font-size:.78rem; color:var(--text2); margin-bottom:1.5rem; }
  .ca-plan-div { height:1px; background:var(--border); margin:1.3rem 0; }
  .ca-plan-list { list-style:none; margin-bottom:1.9rem; }
  .ca-plan-list li { display:flex; gap:.72rem; padding:.42rem 0; font-size:.81rem; color:var(--text2); }
  .ca-ck { color:var(--accent2); font-weight:700; flex-shrink:0; }
  .ca-cx { color:var(--text3); flex-shrink:0; }
  .ca-plan-list li.dim { color:var(--text3); }

  /* compare */
  .ca-compare {
    margin-top:4.5rem; border:1px solid var(--border); border-radius:14px; overflow:hidden;
    opacity:0; transform:translateY(18px); transition:opacity .45s ease, transform .45s ease;
  }
  .ca-compare.visible { opacity:1; transform:translateY(0); }
  .ca-cmp-hd { display:grid; grid-template-columns:2fr 1fr 1fr; background:var(--surface2); border-bottom:1px solid var(--border); }
  .ca-cmp-hd div, .ca-cmp-row div { padding:.95rem 1.4rem; font-size:.81rem; }
  .ca-cmp-hd div { font-weight:600; font-family:var(--mono); font-size:.72rem; color:var(--text2); }
  .ca-cmp-hd div:not(:first-child) { text-align:center; color:var(--accent); }
  .ca-cmp-row { display:grid; grid-template-columns:2fr 1fr 1fr; border-bottom:1px solid rgba(255,255,255,.035); transition:background .15s; }
  .ca-cmp-row:last-child { border:none; }
  .ca-cmp-row:hover { background:rgba(0,200,248,.025); }
  .ca-cmp-row div:not(:first-child) { text-align:center; font-family:var(--mono); font-size:.78rem; color:var(--accent2); }
  .ca-cmp-row div:first-child { color:var(--text2); }
  .ca-no { color:var(--text3) !important; }

  /* ── DOCS ── */
  .ca-docs-layout { display:grid; grid-template-columns:210px 1fr; gap:2.5rem; padding:4rem 0; }
  .ca-sidebar { position:sticky; top:88px; height:fit-content; }
  .ca-api-grp { margin-bottom:2rem; }
  .ca-api-grp h4 { font-size:.66rem; font-family:var(--mono); letter-spacing:.14em; color:var(--text3); text-transform:uppercase; margin-bottom:.65rem; }
  .ca-api-lnk {
    display:block; padding:.4rem .78rem; font-size:.8rem; color:var(--text2);
    border-radius:6px; cursor:pointer; border-left:2px solid transparent; transition:all .15s;
  }
  .ca-api-lnk:hover, .ca-api-lnk.on { color:var(--accent); background:rgba(0,200,248,.06); border-left-color:var(--accent); }
  .ca-ep-block { margin-bottom:2.4rem; }
  .ca-ep-hd { display:flex; align-items:center; gap:1rem; margin-bottom:.9rem; }
  .ca-method { font-family:var(--mono); font-size:.7rem; font-weight:700; padding:.23rem .68rem; border-radius:5px; }
  .ca-get { background:rgba(0,200,248,.12); color:var(--accent); }
  .ca-post { background:rgba(0,232,135,.12); color:var(--accent2); }
  .ca-ep-path { font-family:var(--mono); font-size:.88rem; color:var(--text); }
  .ca-ep-desc { font-size:.82rem; color:var(--text2); margin-bottom:.9rem; }
  .ca-snippet { background:var(--surface); border:1px solid var(--border); border-radius:10px; overflow:hidden; }
  .ca-snippet-tabs { display:flex; border-bottom:1px solid var(--border); }
  .ca-stab { padding:.52rem .95rem; font-size:.7rem; font-family:var(--mono); color:var(--text2); cursor:pointer; border-bottom:2px solid transparent; }
  .ca-stab.on { color:var(--accent); border-bottom-color:var(--accent); }
  .ca-snippet-body { padding:1.15rem 1.35rem; font-family:var(--mono); font-size:.74rem; line-height:1.85; color:#8bb8cc; overflow-x:auto; }
  .ca-resp { background:rgba(0,232,135,.04); border:1px solid rgba(0,232,135,.1); border-radius:10px; padding:1.15rem 1.35rem; font-family:var(--mono); font-size:.74rem; line-height:1.85; color:#8bb8cc; margin-top:.9rem; overflow-x:auto; }
  .ca-ep-div { height:1px; background:var(--border); margin:2.4rem 0; }

  /* ── BUY ── */
  .ca-buy-wrap { max-width:740px; margin:0 auto; padding:4rem 0 6rem; }

  /* stepper */
  .ca-steps { display:flex; align-items:center; margin-bottom:3.5rem; }
  .ca-step { display:flex; flex-direction:column; align-items:center; flex:1; position:relative; }
  .ca-step:not(:last-child)::after {
    content:''; position:absolute; top:18px;
    left:calc(50% + 20px); right:calc(-50% + 20px);
    height:1px; background:var(--border); z-index:0; transition:background .3s;
  }
  .ca-step.done:not(:last-child)::after { background:var(--accent); }
  .ca-step-circle {
    width:36px; height:36px; border-radius:50%; border:2px solid var(--border);
    display:flex; align-items:center; justify-content:center;
    font-family:var(--mono); font-size:.78rem; font-weight:700;
    color:var(--text3); background:var(--bg2); transition:all .3s; z-index:1; position:relative;
  }
  .ca-step.active .ca-step-circle { border-color:var(--accent); color:var(--accent); box-shadow:0 0 18px rgba(0,200,248,.22); }
  .ca-step.done .ca-step-circle { border-color:var(--accent2); background:var(--accent2); color:#06090d; }
  .ca-step-lbl { font-size:.7rem; color:var(--text3); margin-top:.52rem; text-align:center; transition:color .3s; }
  .ca-step.active .ca-step-lbl { color:var(--accent); }
  .ca-step.done .ca-step-lbl { color:var(--accent2); }

  /* plan pick */
  .ca-pick-grid { display:grid; grid-template-columns:1fr 1fr; gap:1.15rem; margin-bottom:2rem; }
  .ca-pick {
    background:var(--surface); border:2px solid var(--border);
    border-radius:13px; padding:1.75rem; cursor:pointer; transition:all .25s;
  }
  .ca-pick:hover { border-color:rgba(0,200,248,.4); transform:translateY(-3px); }
  .ca-pick.chosen { border-color:var(--accent); box-shadow:0 0 40px rgba(0,200,248,.1); }
  .ca-pp-tier { font-family:var(--mono); font-size:.66rem; letter-spacing:.12em; color:var(--accent); margin-bottom:.45rem; }
  .ca-pp-name { font-size:1.15rem; font-weight:700; margin-bottom:.25rem; }
  .ca-pp-price { font-family:var(--mono); font-size:1.65rem; font-weight:700; color:var(--text); margin-bottom:.18rem; }
  .ca-pp-price span { font-size:.82rem; color:var(--text2); font-weight:400; }
  .ca-pp-desc { font-size:.77rem; color:var(--text2); line-height:1.6; margin-top:.75rem; }
  .ca-pp-badge {
    display:inline-block; background:rgba(0,200,248,.1); color:var(--accent);
    font-size:.63rem; font-family:var(--mono); padding:.18rem .58rem; border-radius:4px; margin-top:.55rem;
  }

  /* form */
  .ca-form-sec { margin-bottom:1.4rem; }
  .ca-lbl { font-size:.77rem; color:var(--text2); margin-bottom:.55rem; display:block; }
  .ca-lbl-muted { color:var(--text3); }
  .ca-input {
    width:100%; background:var(--surface2); border:1px solid var(--border);
    border-radius:8px; padding:.88rem 1rem; color:var(--text);
    font-family:var(--mono); font-size:.81rem; transition:border-color .2s; outline:none;
  }
  .ca-input:focus { border-color:var(--accent); box-shadow:0 0 0 3px rgba(0,200,248,.07); }
  .ca-input::placeholder { color:var(--text3); }
  .ca-err { font-size:.73rem; color:#ff6b6b; margin-top:.38rem; }

  /* crypto grid */
  .ca-crypto-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:.72rem; }
  .ca-crypto {
    background:var(--surface2); border:1px solid var(--border);
    border-radius:9px; padding:.88rem 1rem; cursor:pointer; transition:all .2s; text-align:center;
  }
  .ca-crypto:hover { border-color:rgba(0,200,248,.35); }
  .ca-crypto.chosen { border-color:var(--accent); background:rgba(0,200,248,.05); }
  .ca-csym { display:block; font-family:var(--mono); font-weight:700; font-size:.98rem; margin-bottom:.14rem; }
  .ca-cname { font-size:.71rem; color:var(--text2); }

  /* order box */
  .ca-order-box { background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:1.55rem; margin-bottom:1.4rem; }
  .ca-order-row { display:flex; justify-content:space-between; padding:.48rem 0; border-bottom:1px solid rgba(255,255,255,.04); font-size:.82rem; color:var(--text2); }
  .ca-order-row:last-child { border:none; }
  .ca-order-v { color:var(--text); font-family:var(--mono); }
  .ca-order-total { font-weight:700; color:var(--text); }
  .ca-order-total .ca-order-v { color:var(--accent); font-size:1.02rem; }

  /* step nav */
  .ca-step-nav { display:flex; gap:1rem; margin-top:1.7rem; }
  .ca-back-btn {
    background:transparent; border:1px solid var(--border); color:var(--text2);
    padding:.78rem 1.5rem; border-radius:8px; font-size:.83rem; cursor:pointer;
    font-family:var(--sans); transition:all .2s;
  }
  .ca-back-btn:hover { border-color:var(--accent); color:var(--accent); }
  .ca-next-btn {
    background:var(--accent); border:none; color:#06090d;
    padding:.78rem 2rem; border-radius:8px; font-size:.86rem; font-weight:700;
    cursor:pointer; font-family:var(--sans); transition:all .2s; flex:1;
  }
  .ca-next-btn:hover { background:var(--accent2); box-shadow:0 8px 28px rgba(0,200,248,.24); transform:translateY(-2px); }

  /* tg card */
  .ca-tg-card { background:var(--surface); border:1px solid var(--border); border-radius:16px; padding:2.6rem; text-align:center; }
  .ca-tg-icon { font-size:3.4rem; margin-bottom:1.1rem; display:block; }
  .ca-tg-card h3 { font-size:1.25rem; font-weight:700; margin-bottom:.65rem; }
  .ca-tg-card p { color:var(--text2); font-size:.86rem; line-height:1.72; max-width:430px; margin:0 auto 1.8rem; }
  .ca-tg-detail {
    background:rgba(34,158,217,.07); border:1px solid rgba(34,158,217,.2);
    border-radius:10px; padding:1.15rem; margin-bottom:1.7rem; text-align:left;
  }
  .ca-tg-row { display:flex; justify-content:space-between; font-size:.8rem; padding:.28rem 0; }
  .ca-tg-k { color:var(--text2); }
  .ca-tg-v { font-family:var(--mono); color:var(--text); }
  .ca-tg-btn {
    width:100%; display:flex; align-items:center; justify-content:center; gap:.65rem;
    padding:1rem; background:#229ED9; color:#fff; border:none; border-radius:9px;
    font-size:.93rem; font-weight:700; cursor:pointer; transition:all .2s; font-family:var(--sans);
  }
  .ca-tg-btn:hover { background:#1a8bbf; transform:translateY(-2px); box-shadow:0 8px 28px rgba(34,158,217,.32); }
  .ca-back-lnk {
    background:none; border:none; color:var(--text2); font-size:.78rem;
    cursor:pointer; margin-top:1.1rem; display:inline-block; text-decoration:underline; font-family:var(--sans);
  }
  .ca-back-lnk:hover { color:var(--accent); }

  /* FOOTER */
  .ca-footer-wrap { border-top:1px solid var(--border); margin-top:4rem; }
  .ca-footer { display:grid; grid-template-columns:1.6fr 1fr 1fr 1fr; gap:2rem; padding:3rem 3rem 2.5rem; max-width:1160px; margin:0 auto; }
  .ca-footer-brand p { font-size:.78rem; color:var(--text2); line-height:1.7; margin-top:.75rem; max-width:200px; }
  .ca-footer-col h4 { font-family:var(--mono); font-size:.66rem; letter-spacing:.12em; text-transform:uppercase; color:var(--text2); margin-bottom:.95rem; }
  .ca-footer-col ul { list-style:none; }
  .ca-footer-col ul li { margin-bottom:.5rem; }
  .ca-footer-col ul li a { color:var(--text2); font-size:.78rem; text-decoration:none; transition:color .2s; cursor:pointer; }
  .ca-footer-col ul li a:hover { color:var(--accent); }
  .ca-footer-bottom {
    border-top:1px solid var(--border); padding:1.35rem 3rem;
    display:flex; align-items:center; justify-content:space-between;
    max-width:1160px; margin:0 auto; font-size:.73rem; color:var(--text3);
  }

  /* RESPONSIVE */
  @media(max-width:900px){
    .ca-nav { padding:.9rem 1.4rem; }
    .ca-hero, .ca-docs-layout { grid-template-columns:1fr; }
    .ca-features { grid-template-columns:1fr; }
    .ca-stats { grid-template-columns:1fr 1fr; }
    .ca-plans { grid-template-columns:1fr; max-width:100%; }
    .ca-pick-grid, .ca-crypto-grid { grid-template-columns:1fr; }
    .ca-container { padding:0 1.4rem; }
    .ca-h1 { font-size:2.1rem; }
    .ca-footer { grid-template-columns:1fr 1fr; }
    .ca-cmp-hd, .ca-cmp-row { grid-template-columns:1.3fr 1fr 1fr; }
  }
`;

// ─── STATIC DATA ──────────────────────────────────────────
const FEATURES = [
  {
    icon: "⚡",
    title: "Real-Time Market Data",
    desc: "Price feeds, OHLCV candles, volume, and liquidity from CoinGecko, Chainlink, and Codex — refreshed every 30 seconds.",
  },
  {
    icon: "🔗",
    title: "60+ Chains, One Endpoint",
    desc: "Ethereum, Solana, Base, Arbitrum, BNB, Polygon, Avalanche, and more. No RPC wiring or custom integrations required.",
  },
  {
    icon: "🛡️",
    title: "Token Security Scanner",
    desc: "Detect rug pulls, honeypots, and malicious contracts via GoPlus and Token Sniffer before users interact.",
  },
  {
    icon: "🐋",
    title: "Whale Tracker",
    desc: "Stream large on-chain transfers and whale wallet movements from Whale Alert in real time.",
  },
  {
    icon: "📊",
    title: "DeFi & Protocol Analytics",
    desc: "TVL, APY, yield farming pools, and liquidity data from DefiLlama and DeBank across all major protocols.",
  },
  {
    icon: "🤖",
    title: "AI Agent Ready",
    desc: "Compatible with Claude, ChatGPT, LangChain, and any MCP-enabled framework. Blockchain context, natively.",
  },
];
const SOURCES = [
  "CoinGecko",
  "DefiLlama",
  "Chainlink",
  "GoPlus",
  "Whale Alert",
  "DeBank",
  "Moralis",
  "Alchemy",
  "The Graph",
  "Dune Analytics",
  "Covalent",
  "QuickNode",
  "Token Sniffer",
  "Codex.io",
  "Glassnode",
];
const CHAINS = [
  "Ethereum",
  "Solana",
  "Base",
  "Arbitrum",
  "BNB Chain",
  "Polygon",
  "Avalanche",
  "Optimism",
  "+52 more",
];
const COMPARE_ROWS = [
  ["Monthly requests", "10,000", "100,000"],
  ["Supported chains", "60+", "60+"],
  ["Token price feeds", "✓", "✓"],
  ["Wallet balance API", "✓", "✓"],
  ["Token security scan", "✓", "✓"],
  ["DeFi analytics (TVL, APY)", "—", "✓", true],
  ["Whale alert stream", "—", "✓", true],
  ["Webhook callbacks", "—", "✓", true],
  ["Support channel", "Email", "Telegram priority"],
  ["Uptime SLA", "99.9%", "99.9%"],
];
const DOC_NAV = {
  "Getting Started": ["Authentication", "Base URL & Headers", "Rate Limits"],
  "Market Data": ["Token Price", "OHLCV Candles", "Token List"],
  Wallet: ["Balances", "Transactions"],
  "DeFi — Pro": ["Protocol TVL", "Whale Alerts", "Token Security"],
};
const CRYPTOS = [
  { sym: "USDT", name: "Tether · ERC-20" },
  { sym: "USDC", name: "USD Coin · ERC-20" },
  { sym: "ETH", name: "Ethereum" },
  { sym: "BNB", name: "BNB Chain" },
];

// ─── REVEAL HOOK ──────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".ca-feat, .ca-plan, .ca-compare");
    const ro = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, []);
}

// ─── COMPONENTS ───────────────────────────────────────────

function Navbar({ page, setPage }) {
  return (
    <nav className="ca-nav">
      <div className="ca-logo" onClick={() => setPage("home")}>
        <div className="ca-logo-mark">CA</div>
        <span className="ca-logo-name">ChainAPI</span>
      </div>
      <ul className="ca-nav-links">
        {["home", "pricing", "docs"].map((p) => (
          <li key={p}>
            <a
              className={page === p ? "active" : ""}
              onClick={() => setPage(p)}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </a>
          </li>
        ))}
        <li>
          <a
            className={`ca-nav-cta${page === "buy" ? " active" : ""}`}
            onClick={() => setPage("buy")}
          >
            Get API Access
          </a>
        </li>
      </ul>
    </nav>
  );
}

function Footer({ setPage }) {
  return (
    <div className="ca-footer-wrap">
      <footer className="ca-footer">
        <div className="ca-footer-brand">
          <div className="ca-logo" style={{ cursor: "default" }}>
            <div className="ca-logo-mark">CA</div>
            <span className="ca-logo-name">ChainAPI</span>
          </div>
          <p>
            On-chain data infrastructure for AI agents. 60+ networks, one clean
            API.
          </p>
        </div>
        <div className="ca-footer-col">
          <h4>Product</h4>
          <ul>
            <li>
              <a onClick={() => setPage("pricing")}>Pricing</a>
            </li>
            <li>
              <a onClick={() => setPage("docs")}>API Docs</a>
            </li>
            <li>
              <a onClick={() => setPage("buy")}>Get Access</a>
            </li>
          </ul>
        </div>
        <div className="ca-footer-col">
          <h4>Support</h4>
          <ul>
            <li>
              <a href={TG_LINK} target="_blank" rel="noreferrer">
                Telegram Community
              </a>
            </li>
            <li>
              <a>Status Page</a>
            </li>
            <li>
              <a>Changelog</a>
            </li>
          </ul>
        </div>
        <div className="ca-footer-col">
          <h4>Legal</h4>
          <ul>
            <li>
              <a>Terms of Service</a>
            </li>
            <li>
              <a>Privacy Policy</a>
            </li>
          </ul>
        </div>
      </footer>
      <div className="ca-footer-bottom">
        <span>© 2026 ChainAPI. All rights reserved.</span>
        <span style={{ fontFamily: "var(--mono)", fontSize: ".68rem" }}>
          v1.0 · On-Chain
        </span>
      </div>
    </div>
  );
}

// ─── PAGE: HOME ───────────────────────────────────────────
function HomePage({ setPage }) {
  useReveal();
  return (
    <div className="ca-page">
      <div className="ca-container">
        {/* HERO */}
        <div className="ca-hero">
          <div>
            <div className="ca-badge">
              <span className="ca-bdot" />
              Live — On-Chain Data Infrastructure
            </div>
            <h1 className="ca-h1">
              On-Chain Intelligence
              <br />
              for <span className="ca-grad">AI&nbsp;Agents</span>
            </h1>
            <p className="ca-hero-desc">
              ChainAPI delivers real-time blockchain data across 60+ networks
              through a single, standardized API. Query prices, wallet balances,
              DeFi analytics, whale alerts, and smart contract security — one
              endpoint, every chain.
            </p>
            <div className="ca-hero-btns">
              <button
                className="ca-btn ca-btn-primary"
                onClick={() => setPage("buy")}
              >
                Start Building
              </button>
              <button
                className="ca-btn ca-btn-outline"
                onClick={() => setPage("docs")}
              >
                View Docs
              </button>
            </div>
            <div className="ca-pills">
              {CHAINS.map((c) => (
                <span key={c} className="ca-pill">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* CODE CARD */}
          <div className="ca-code-card">
            <div className="ca-code-bar">
              <div className="ca-dot" style={{ background: "#ff5f56" }} />
              <div className="ca-dot" style={{ background: "#ffbd2e" }} />
              <div className="ca-dot" style={{ background: "#27c93f" }} />
              <span className="ca-code-file">example.py</span>
            </div>
            <div
              className="ca-code-body"
              dangerouslySetInnerHTML={{
                __html: `
<span class="kw">import</span> chainapi<br><br>
<span class="cm"># Initialize with your API key</span><br>
client = chainapi.<span class="fn">Client</span>(<br>
&nbsp;&nbsp;api_key=<span class="str">"ca_live_xxxxxxxx"</span><br>
)<br><br>
<span class="cm"># Real-time token price</span><br>
price = client.price.<span class="fn">get</span>(<span class="str">"ETH"</span>, <span class="str">"USD"</span>)<br>
<span class="ok">print</span>(price.value) <span class="cm"># 3,412.80</span><br><br>
<span class="cm"># Wallet balances on any chain</span><br>
wallet = client.wallet.<span class="fn">balances</span>(<br>
&nbsp;&nbsp;address=<span class="str">"0xAbC..."</span>,<br>
&nbsp;&nbsp;chain=<span class="str">"ethereum"</span><br>
)<br><br>
<span class="cm"># Whale movement stream</span><br>
alerts = client.whales.<span class="fn">stream</span>(<br>
&nbsp;&nbsp;min_usd=<span class="nm">500_000</span><br>
)`,
              }}
            />
          </div>
        </div>

        {/* STATS */}
        <div className="ca-stats">
          {[
            ["60+", "Blockchain Networks"],
            ["250+", "API Endpoints"],
            ["99.9%", "Uptime SLA"],
            ["<30s", "Data Refresh Rate"],
          ].map(([v, k]) => (
            <div key={k} className="ca-stat">
              <span className="ca-stat-val">{v}</span>
              <span className="ca-stat-key">{k}</span>
            </div>
          ))}
        </div>

        {/* FEATURES */}
        <div className="ca-section">
          <div className="ca-tag"> Core Capabilities</div>
          <h2 className="ca-h2">
            Everything you need to build
            <br />
            on-chain applications
          </h2>
          <p className="ca-lead">
            From live prices to deep DeFi analytics — one API, every chain.
          </p>
          <div className="ca-features">
            {FEATURES.map((f) => (
              <div key={f.title} className="ca-feat">
                <div className="ca-feat-icon">{f.icon}</div>
                <div className="ca-feat-title">{f.title}</div>
                <div className="ca-feat-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SOURCES */}
        <div className="ca-section" style={{ paddingTop: 0 }}>
          <div className="ca-tag">Data Sources</div>
          <h2 className="ca-h2">Direct from authoritative sources</h2>
          <p className="ca-lead">
            No middlemen. Aggregated from the most trusted providers, served
            through one clean interface.
          </p>
          <div className="ca-sources">
            {SOURCES.map((s) => (
              <span key={s} className="ca-chip">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Footer setPage={setPage} />
    </div>
  );
}

// ─── PAGE: PRICING ────────────────────────────────────────
function PricingPage({ setPage }) {
  useReveal();
  const basicFeatures = [
    [true, "10,000 API requests / month"],
    [true, "60+ blockchain networks"],
    [true, "Real-time token prices"],
    [true, "Wallet balance queries"],
    [true, "Token security scanner"],
    [true, "Email support"],
    [false, "DeFi & protocol analytics"],
    [false, "Whale alert stream"],
    [false, "Webhook callbacks"],
  ];
  const proFeatures = [
    [true, "100,000 API requests / month"],
    [true, "60+ blockchain networks"],
    [true, "Real-time token prices"],
    [true, "Wallet balance queries"],
    [true, "Token security scanner"],
    [true, "DeFi & protocol analytics"],
    [true, "Whale alert stream"],
    [true, "Webhook callbacks"],
    [true, "Priority Telegram support"],
  ];
  return (
    <div className="ca-page">
      <div className="ca-container">
        <div className="ca-section">
          <div className="ca-tag">Pricing Plans</div>
          <h2 className="ca-h2">Simple, transparent pricing</h2>
          <p className="ca-lead">
            Two plans. No hidden fees. Pay with crypto on-chain — finalized
            securely via Telegram.
          </p>

          <div className="ca-plans">
            {/* BASIC */}
            <div className="ca-plan">
              <div className="ca-plan-tier">BASIC</div>
              <div className="ca-plan-price">
                $29 <sub>/month</sub>
              </div>
              <div className="ca-plan-cycle">Pay with USDT, USDC, or ETH</div>
              <div className="ca-plan-div" />
              <ul className="ca-plan-list">
                {basicFeatures.map(([ok, txt]) => (
                  <li key={txt} className={!ok ? "dim" : ""}>
                    <span className={ok ? "ca-ck" : "ca-cx"}>
                      {ok ? "✓" : "—"}
                    </span>
                    {txt}
                  </li>
                ))}
              </ul>
              <button
                className="ca-btn ca-btn-outline"
                style={{ width: "100%" }}
                onClick={() => setPage("buy")}
              >
                Get Started
              </button>
            </div>
            {/* PRO */}
            <div className="ca-plan featured">
              <div className="ca-pop">MOST POPULAR</div>
              <div className="ca-plan-tier">PRO</div>
              <div className="ca-plan-price">
                $99 <sub>/month</sub>
              </div>
              <div className="ca-plan-cycle">Pay with USDT, USDC, or ETH</div>
              <div className="ca-plan-div" />
              <ul className="ca-plan-list">
                {proFeatures.map(([ok, txt]) => (
                  <li key={txt}>
                    <span className="ca-ck">✓</span>
                    {txt}
                  </li>
                ))}
              </ul>
              <button
                className="ca-btn ca-btn-primary"
                style={{ width: "100%" }}
                onClick={() => setPage("buy")}
              >
                Get Pro Access
              </button>
            </div>
          </div>

          {/* COMPARE */}
          <div className="ca-compare">
            <div className="ca-cmp-hd">
              <div>Feature</div>
              <div>Basic</div>
              <div>Pro</div>
            </div>
            {COMPARE_ROWS.map(([feat, b, p, noBasic]) => (
              <div key={feat} className="ca-cmp-row">
                <div>{feat}</div>
                <div className={noBasic ? "ca-no" : ""}>{b}</div>
                <div>{p}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE: DOCS ───────────────────────────────────────────
function DocsPage() {
  const [activeLink, setActiveLink] = useState("Authentication");
  return (
    <div className="ca-page">
      <div className="ca-container">
        <div className="ca-docs-layout">
          <aside className="ca-sidebar">
            {Object.entries(DOC_NAV).map(([group, links]) => (
              <div key={group} className="ca-api-grp">
                <h4>{group}</h4>
                {links.map((l) => (
                  <span
                    key={l}
                    className={`ca-api-lnk${activeLink === l ? " on" : ""}`}
                    onClick={() => setActiveLink(l)}
                  >
                    {l}
                  </span>
                ))}
              </div>
            ))}
          </aside>

          <div className="ca-api-content">
            <div style={{ padding: "4rem 0 2rem" }}>
              <div className="ca-tag"> API Reference</div>
              <h2 className="ca-h2">Documentation</h2>
              <p className="ca-lead" style={{ marginBottom: 0 }}>
                Base URL:{" "}
                <code
                  style={{
                    fontFamily: "var(--mono)",
                    color: "var(--accent)",
                    fontSize: ".83rem",
                  }}
                >
                  https://api.chainapi.io/v1
                </code>
              </p>
            </div>

            {/* AUTH */}
            <div className="ca-ep-block">
              <h3 style={{ fontSize: "1.02rem", marginBottom: ".45rem" }}>
                Authentication
              </h3>
              <p className="ca-ep-desc">
                Pass your API key via the{" "}
                <code
                  style={{ fontFamily: "var(--mono)", color: "var(--accent2)" }}
                >
                  X-API-Key
                </code>{" "}
                header on every request.
              </p>
              <div className="ca-snippet">
                <div className="ca-snippet-tabs">
                  <span className="ca-stab on">curl</span>
                  <span className="ca-stab">Python</span>
                  <span className="ca-stab">JavaScript</span>
                </div>
                <div
                  className="ca-snippet-body"
                  dangerouslySetInnerHTML={{
                    __html: `curl https://api.chainapi.io/v1/price/ETH \\<br>&nbsp;&nbsp;-H <span class="str">"X-API-Key: ca_live_xxxxxxxx"</span>`,
                  }}
                />
              </div>
            </div>
            <div className="ca-ep-div" />

            {/* PRICE */}
            <div className="ca-ep-block">
              <div className="ca-ep-hd">
                <span className="ca-method ca-get">GET</span>
                <span className="ca-ep-path">/price/{"{token}"}</span>
              </div>
              <p className="ca-ep-desc">
                Get the real-time USD price and 24h stats of any token. Supports
                10,000+ tokens across all chains.
              </p>
              <div className="ca-snippet">
                <div className="ca-snippet-tabs">
                  <span className="ca-stab on">curl</span>
                  <span className="ca-stab">Python</span>
                </div>
                <div
                  className="ca-snippet-body"
                  dangerouslySetInnerHTML={{
                    __html: `curl "https://api.chainapi.io/v1/<span class="fn">price</span>/ETH?currency=USD" \\<br>&nbsp;&nbsp;-H <span class="str">"X-API-Key: ca_live_xxxx"</span>`,
                  }}
                />
              </div>
              <div
                className="ca-resp"
                dangerouslySetInnerHTML={{
                  __html: `{ <span class="str">"token"</span>: <span class="str">"ETH"</span>, <span class="str">"price"</span>: <span class="nm">3412.80</span>, <span class="str">"change_24h"</span>: <span class="nm">2.34</span> }`,
                }}
              />
            </div>
            <div className="ca-ep-div" />

            {/* WALLET */}
            <div className="ca-ep-block">
              <div className="ca-ep-hd">
                <span className="ca-method ca-get">GET</span>
                <span className="ca-ep-path">
                  /wallet/{"{address}"}/balances
                </span>
              </div>
              <p className="ca-ep-desc">
                Returns all token balances for a wallet address on a given
                chain.
              </p>
              <div className="ca-snippet">
                <div className="ca-snippet-tabs">
                  <span className="ca-stab on">curl</span>
                  <span className="ca-stab">Python</span>
                </div>
                <div
                  className="ca-snippet-body"
                  dangerouslySetInnerHTML={{
                    __html: `curl "https://api.chainapi.io/v1/<span class="fn">wallet</span>/0xAbC.../balances?chain=ethereum" \\<br>&nbsp;&nbsp;-H <span class="str">"X-API-Key: ca_live_xxxx"</span>`,
                  }}
                />
              </div>
              <div
                className="ca-resp"
                dangerouslySetInnerHTML={{
                  __html: `{ <span class="str">"address"</span>: <span class="str">"0xAbC..."</span>, <span class="str">"balances"</span>: [{ <span class="str">"token"</span>: <span class="str">"ETH"</span>, <span class="str">"amount"</span>: <span class="nm">2.5</span> }] }`,
                }}
              />
            </div>
            <div className="ca-ep-div" />

            {/* WHALES */}
            <div className="ca-ep-block">
              <div className="ca-ep-hd">
                <span className="ca-method ca-get">GET</span>
                <span className="ca-ep-path">
                  /whales/alerts &nbsp;
                  <span
                    style={{
                      fontSize: ".68rem",
                      color: "var(--orange)",
                      fontFamily: "var(--mono)",
                    }}
                  >
                    PRO
                  </span>
                </span>
              </div>
              <p className="ca-ep-desc">
                Stream large on-chain transfers. Filter by minimum USD value,
                chain, or token symbol.
              </p>
              <div className="ca-snippet">
                <div className="ca-snippet-tabs">
                  <span className="ca-stab on">curl</span>
                </div>
                <div
                  className="ca-snippet-body"
                  dangerouslySetInnerHTML={{
                    __html: `curl "https://api.chainapi.io/v1/<span class="fn">whales</span>/alerts?min_usd=500000" \\<br>&nbsp;&nbsp;-H <span class="str">"X-API-Key: ca_live_xxxx"</span>`,
                  }}
                />
              </div>
            </div>
            <div className="ca-ep-div" />

            {/* SECURITY */}
            <div className="ca-ep-block">
              <div className="ca-ep-hd">
                <span className="ca-method ca-post">POST</span>
                <span className="ca-ep-path">/token/security</span>
              </div>
              <p className="ca-ep-desc">
                Scan a contract address for honeypot, rug pull, and ownership
                risks. Returns a 0–100 safety score.
              </p>
              <div className="ca-snippet">
                <div className="ca-snippet-tabs">
                  <span className="ca-stab on">curl</span>
                </div>
                <div
                  className="ca-snippet-body"
                  dangerouslySetInnerHTML={{
                    __html: `curl -X POST https://api.chainapi.io/v1/<span class="fn">token</span>/security \\<br>&nbsp;&nbsp;-H <span class="str">"X-API-Key: ca_live_xxxx"</span> \\<br>&nbsp;&nbsp;-d '{ <span class="str">"contract"</span>: <span class="str">"0x..."</span>, <span class="str">"chain"</span>: <span class="str">"ethereum"</span> }'`,
                  }}
                />
              </div>
              <div
                className="ca-resp"
                dangerouslySetInnerHTML={{
                  __html: `{ <span class="str">"is_honeypot"</span>: <span class="ok">false</span>, <span class="str">"score"</span>: <span class="nm">94</span>, <span class="str">"warnings"</span>: [] }`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE: BUY ────────────────────────────────────────────
function BuyPage() {
  const [step, setStep] = useState(1);
  const [plan, setPlan] = useState("basic");
  const [currency, setCurrency] = useState("USDT");
  const [email, setEmail] = useState("");
  const [usecase, setUsecase] = useState("");
  const [wallet, setWallet] = useState("");
  const [emailErr, setEmailErr] = useState(false);
  const [walletErr, setWalletErr] = useState(false);

  const price = plan === "pro" ? 99 : 29;
  const planLabel = plan === "pro" ? "Pro" : "Basic";

  function goStep(n) {
    if (n === 2) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      setEmailErr(!ok);
      if (!ok) return;
    }
    if (n === 3) {
      const ok = wallet.trim().length > 8;
      setWalletErr(!ok);
      if (!ok) return;
    }
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function redirectTelegram() {
    const txt =
      `Hello! I'd like to purchase the ChainAPI ${planLabel} plan.\n\nPlan: ${planLabel} ($${price}) / month\nCurrency: ${currency}\nWallet: ${wallet}\nEmail: ${email}` +
      (usecase ? `\nUse case: ${usecase}` : "");
    window.open(TG_LINK + "?text=" + encodeURIComponent(txt), "_blank");
  }

  const shortWallet =
    wallet.length > 24
      ? wallet.slice(0, 14) + "..." + wallet.slice(-6)
      : wallet;

  return (
    <div className="ca-page">
      <div className="ca-container">
        <div className="ca-buy-wrap">
          <div style={{ marginBottom: "2.5rem" }}>
            <div className="ca-tag"> Get API Access</div>
            <h2 className="ca-h2">Purchase your plan</h2>
            <p className="ca-lead">
              On-chain payment · API key delivered via Telegram
            </p>
          </div>

          {/* STEPPER */}
          <div className="ca-steps">
            {[
              ["Plan & Details", 1],
              ["Payment", 2],
              ["Telegram", 3],
            ].map(([lbl, n]) => (
              <div
                key={n}
                className={`ca-step${step === n ? " active" : step > n ? " done" : ""}`}
              >
                <div className="ca-step-circle">{step > n ? "✓" : n}</div>
                <div className="ca-step-lbl">{lbl}</div>
              </div>
            ))}
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <div>
              <div className="ca-pick-grid">
                <div
                  className={`ca-pick${plan === "basic" ? " chosen" : ""}`}
                  onClick={() => setPlan("basic")}
                >
                  <div className="ca-pp-tier"> BASIC</div>
                  <div className="ca-pp-name">Basic</div>
                  <div className="ca-pp-price">
                    $29 <span>/month</span>
                  </div>
                  <div className="ca-pp-desc">
                    10,000 requests/month. Ideal for indie developers and
                    early-stage projects building on-chain tools.
                  </div>
                  <span className="ca-pp-badge">10K requests/month</span>
                </div>
                <div
                
                  className={`ca-pick${plan === "pro" ? " chosen" : ""}`}
                  onClick={() => setPlan("pro")}
                >
                  <div className="ca-pp-tier"> PRO ⭐</div>
                  <div className="ca-pp-name">Pro</div>
                  <div className="ca-pp-price">
                    $99 <span>/month</span>
                  </div>
                  <div className="ca-pp-desc">
                    100,000 requests/month. DeFi analytics, whale alerts,
                    webhooks, and priority Telegram support.
                  </div>
                  <span className="ca-pp-badge">
                    100K requests · All features
                  </span>
                </div>
              </div>

              <div className="ca-form-sec">
                <label className="ca-lbl">
                  Email address{" "}
                  <span className="ca-lbl-muted">
                    (API key will be sent here)
                  </span>
                </label>
                <input
                  className="ca-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {emailErr && (
                  <div className="ca-err">
                    Please enter a valid email address.
                  </div>
                )}
              </div>
              <div className="ca-form-sec">
                <label className="ca-lbl">
                  Describe your use case{" "}
                  <span className="ca-lbl-muted">(optional)</span>
                </label>
                <input
                  className="ca-input"
                  placeholder="e.g. AI trading bot, DeFi dashboard..."
                  value={usecase}
                  onChange={(e) => setUsecase(e.target.value)}
                />
              </div>
              <div className="ca-step-nav">
                <button className="ca-next-btn" onClick={() => goStep(2)}>
                  Continue to Payment →
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div>
              <div className="ca-form-sec">
                <label className="ca-lbl">Pay with</label>
                <div className="ca-crypto-grid">
                  {CRYPTOS.map((c) => (
                    <div
                      key={c.sym}
                      className={`ca-crypto${currency === c.sym ? " chosen" : ""}`}
                      onClick={() => setCurrency(c.sym)}
                    >
                      <span className="ca-csym">{c.sym}</span>
                      <span className="ca-cname">{c.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="ca-form-sec">
                <label className="ca-lbl">
                  Your wallet address{" "}
                  <span className="ca-lbl-muted">
                    (transaction verified from this address)
                  </span>
                </label>
                <input
                  className="ca-input"
                  placeholder="0x..."
                  value={wallet}
                  onChange={(e) => setWallet(e.target.value)}
                />
                {walletErr && (
                  <div className="ca-err">
                    Please enter your wallet address.
                  </div>
                )}
              </div>

              <div className="ca-order-box">
                {[
                  ["Plan", planLabel],
                  ["Billing", "1 month"],
                  ["Currency", currency],
                  ["Price", "$" + price],
                ].map(([k, v]) => (
                  <div key={k} className="ca-order-row">
                    <span>{k}</span>
                    <span className="ca-order-v">{v}</span>
                  </div>
                ))}
                <div className="ca-order-row ca-order-total">
                  <span>Total due</span>
                  <span className="ca-order-v">
                    ${price} {currency}
                  </span>
                </div>
              </div>

              <div className="ca-step-nav">
                <button className="ca-back-btn" onClick={() => setStep(1)}>
                  ← Back
                </button>
                <button className="ca-next-btn" onClick={() => goStep(3)}>
                  Proceed to Telegram →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="ca-tg-card">
              <span className="ca-tg-icon">✈️</span>
              <h3>Complete your order on Telegram</h3>
              <p>
                Your order is ready. Open our Telegram group — a team member
                will send you the payment address and confirm your API key
                within minutes after on-chain verification.
              </p>

              <div className="ca-tg-detail">
                {[
                  ["Plan", planLabel],
                  ["Amount", `$${price} ${currency}`],
                  ["Currency", currency],
                  ["Wallet", shortWallet || "—"],
                  ["Email", email || "—"],
                ].map(([k, v]) => (
                  <div key={k} className="ca-tg-row">
                    <span className="ca-tg-k">{k}</span>
                    <span
                      className="ca-tg-v"
                      style={{
                        fontSize:
                          k === "Wallet" || k === "Email" ? ".7rem" : undefined,
                      }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>

              <button className="ca-tg-btn" onClick={redirectTelegram}>
                <span style={{ fontSize: "1.25rem" }}>✈️</span> Open Telegram
                Group
              </button>

              <div
                style={{
                  marginTop: "1.3rem",
                  fontSize: ".76rem",
                  color: "var(--text2)",
                  lineHeight: 1.75,
                }}
              >
                ⏱ API keys typically delivered within{" "}
                <strong style={{ color: "var(--text)" }}>5–10 minutes</strong>{" "}
                after on-chain confirmation.
                <br />
                🔒 Payments are verified on-chain. No personal data is stored.
              </div>

              <button className="ca-back-lnk" onClick={() => setStep(2)}>
                ← Edit payment details
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────
export default function ChainAPIPage() {
  const [page, setPage] = useState("home");

  // inject CSS once
  useEffect(() => {
    const id = "chainapi-styles";
    if (!document.getElementById(id)) {
      const style = document.createElement("style");
      style.id = id;
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    return () => {};
  }, []);

  // scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const pages = {
    home: <HomePage setPage={setPage} />,
    pricing: <PricingPage setPage={setPage} />,
    docs: <DocsPage />,
    buy: <BuyPage />,
  };

  return (
    <div className="ca-root">
      <Navbar page={page} setPage={setPage} />
      {pages[page]}
    </div>
  );
}
