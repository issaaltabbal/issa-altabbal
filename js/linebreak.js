/* Line-break rule (Issa, 2026-12-11): when text wraps, make the lines as equal as possible,
   with the upper line equal to or slightly longer than the lower one.
   How: keep normal wrapping (it fills upper lines first), find the narrowest box that keeps the
   same number of lines, then widen it step by step until the last line is no longer than the
   line above it. Elements with a manual <br> keep the author's breaks. */
(() => {
  const SEL = "h1, h2, h3, .lead, .offer__title, .hero__lead, .pkg__o, .pkg__who, .path p, .pcard p, .entry__card p, .steps p, .terms dd, .stage li, .case p";
  function lineWidths(el) {
    const cs = getComputedStyle(el);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.3;
    const rg = document.createRange();
    rg.selectNodeContents(el);
    const rows = [];
    for (const r of rg.getClientRects()) {
      if (r.width < 1) continue;
      const mid = (r.top + r.bottom) / 2;
      let row = rows.find((x) => Math.abs(x.mid - mid) < lh / 2);
      if (!row) rows.push((row = { mid, l: r.left, r: r.right }));
      row.l = Math.min(row.l, r.left); row.r = Math.max(row.r, r.right);
    }
    return rows.sort((a, b) => a.mid - b.mid).map((x) => x.r - x.l);
  }
  const ok = (w) => w.length < 2 || w[w.length - 1] <= w[w.length - 2] + 1;
  function fit(el) {
    el.style.maxWidth = "";
    if (!el.offsetParent || el.querySelector("br")) return;
    const full = el.getBoundingClientRect().width;
    if (full < 60) return;
    const n = lineWidths(el).length;
    if (n < 2) return;
    let lo = full / n, hi = full;
    for (let i = 0; i < 10; i++) {
      const mid = (lo + hi) / 2;
      el.style.maxWidth = mid + "px";
      if (lineWidths(el).length > n) lo = mid; else hi = mid;
    }
    const step = Math.max(2, full * 0.015);
    for (let w = Math.ceil(hi) + 1; w < full; w += step) {
      el.style.maxWidth = w + "px";
      const ws = lineWidths(el);
      if (ws.length === n && ok(ws)) { if (getComputedStyle(el).textAlign === "center") el.style.marginInline = "auto"; return; }
    }
    el.style.maxWidth = "";
  }
  let timer = 0, busy = false;
  function run() {
    if (busy) return;
    busy = true;
    document.querySelectorAll(SEL).forEach((el) => { el.style.textWrap = "wrap"; fit(el); });
    busy = false;
  }
  const later = () => { clearTimeout(timer); timer = setTimeout(run, 150); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  window.addEventListener("load", later);
  window.addEventListener("resize", later);
  new MutationObserver((m) => { if (!busy && m.some((r) => r.type === "childList" || r.attributeName === "lang")) later(); })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["lang"] });
  run();
})();
