// App sites (Queens Court, Looking Glass): wires every Buy button to the Gumroad link in data/products.js.
(() => {
  const P = window.PRODUCTS || {};
  document.querySelectorAll("[data-buy]").forEach(btn => {
    const p = P[btn.dataset.buy]; if (!p) return;
    const tail = p.price ? ` · ${p.price}` : "";
    const label = btn.dataset.label || `Get it${tail}`;
    if (p.buy) {
      btn.href = p.buy; btn.target = "_blank"; btn.rel = "noopener"; btn.textContent = label;
      btn.setAttribute("data-track", `${btn.dataset.buy}.buy`);       // Buy clicks are counted (assets/traffic.js)
    } else {
      btn.removeAttribute("href"); btn.classList.add("soon"); btn.setAttribute("aria-disabled", "true");
      btn.textContent = btn.classList.contains("gum") ? "Coming soon to Gumroad" : `Coming soon${tail}`;
    }
  });
  // Demo video: YouTube embed once an ID is set in data/products.js
  document.querySelectorAll("[data-demo]").forEach(box => {
    const p = P[box.dataset.demo]; const id = p && String(p.demo || "").replace(/[^\w-]/g, "");
    if (!id) return;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${id}`; f.title = `${p.name} demo`; f.loading = "lazy";
    f.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture"; f.allowFullscreen = true;
    box.replaceChildren(f); box.classList.add("has-video");
  });
  // Free demo download buttons: data-demo-download="looking-glass". Clicks are counted (data-track) once the link is set.
  document.querySelectorAll("[data-demo-download]").forEach(btn => {
    const p = P[btn.dataset.demoDownload]; if (!p) return;
    if (p.demoDownload) {
      btn.href = p.demoDownload; btn.target = "_blank"; btn.rel = "noopener";
      btn.textContent = btn.dataset.label || (btn.dataset.demoDownload === "looking-glass" ? "Try the free demo · 3 streams" : "Try the free demo");
      btn.setAttribute("data-track", `${btn.dataset.demoDownload}.demo-download`);
    } else {
      btn.removeAttribute("href"); btn.classList.add("soon"); btn.setAttribute("aria-disabled", "true");
      btn.textContent = `Free demo · available ${p.demoDate || "soon"}`;
    }
  });
  // Affiliate sign-up buttons
  document.querySelectorAll("[data-affiliate]").forEach(a => {
    const app = a.dataset.product || (location.pathname.match(/(queens-court|looking-glass)\//) || [])[1] || "";
    const form = (P[app] && P[app].affiliateForm) || "";
    if (form) { a.href = form; a.target = "_blank"; a.rel = "noopener"; }
    else if (P.supportEmail) a.href = "mailto:" + P.supportEmail + "?subject=Affiliate%20application&body=Name%3A%0AChannel%20link%3A%0AWho%20sent%20you%3F%20(optional)%3A%0AOK%20to%20name%20you%20in%20shout-outs%3F%20(yes%2Fno)%3A";
    if (a.dataset.affiliate === "apply") a.setAttribute("data-track", (app || "studio") + ".affiliate-apply");
  });
  // Screenshot slots: until the file exists, show what belongs there
  document.querySelectorAll(".shot img").forEach(img => {
    const miss = () => img.closest(".shot").classList.add("missing");
    if (img.complete && !img.naturalWidth) miss(); else img.addEventListener("error", miss);
  });
  document.querySelectorAll("video[data-optional]").forEach(v => {
    const gone = () => v.remove();
    v.addEventListener("error", gone, true); v.querySelectorAll("source").forEach(s => s.addEventListener("error", gone));
  });
  // Game Dev Kit store buttons: data-kit="admob" data-store="fab|unity|gumroad"
  const STORE = { fab: "Fab", unity: "Unity Asset Store", gumroad: "Gumroad" };
  document.querySelectorAll("[data-kit][data-store]").forEach(b => {
    const k = (P.devkits || {})[b.dataset.kit]; if (!k) return;
    const url = k[b.dataset.store], name = STORE[b.dataset.store] || b.dataset.store;
    if (url) { b.href = url; b.target = "_blank"; b.rel = "noopener"; b.textContent = `Get it on ${name}`; b.classList.remove("soon");
      b.setAttribute("data-track", `dev-kits.${b.dataset.kit}-${b.dataset.store}`); }
    else { b.removeAttribute("href"); b.classList.add("soon"); b.setAttribute("aria-disabled", "true"); b.textContent = `${name} · Coming soon`; }
  });
  document.querySelectorAll("iframe[data-form]").forEach(f => { if (P.supportForm) f.src = P.supportForm; });
  document.querySelectorAll("a[data-form]").forEach(a => { if (P.supportForm) a.href = P.supportForm; });
  document.querySelectorAll("[data-price]").forEach(el => { const p = P[el.dataset.price]; if (p && p.price) el.textContent = p.price; });
  document.querySelectorAll("[data-support]").forEach(a => {
    if (P.supportEmail) { a.href = "mailto:" + P.supportEmail; if (!a.textContent.trim()) a.textContent = P.supportEmail; }
  });
})();
