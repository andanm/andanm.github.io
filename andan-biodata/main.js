/* =========================================================
   Matrimonial Biodata – Andan
   Settings you may want to change are at the top.
   ========================================================= */

// WhatsApp number: country code + number, no "+" or spaces (91 = India)
const WHATSAPP_NUMBER = "918970550550";
const WHATSAPP_MESSAGE = "Namaskara, I saw Andan's matrimonial biodata and would like to connect.";

// Name of the downloaded PDF file
const PDF_FILE_NAME = "Andan-M-Gunasagar-Matrimonial-Biodata.pdf";

/* ---------------------------------------------------------
   1. WhatsApp links
   --------------------------------------------------------- */
const waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
document.querySelectorAll(".js-whatsapp").forEach(a => { a.href = waUrl; });

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------------------------------------------------------
   1b. Language dropdown (English / ಕನ್ನಡ)
   --------------------------------------------------------- */
function currentLang() { return document.documentElement.classList.contains("lang-kn") ? "kn" : "en"; }
(function langSwitch() {
  const sel = document.getElementById("lang-select");
  if (!sel) return;
  sel.value = currentLang();
  sel.addEventListener("change", () => {
    const l = sel.value === "kn" ? "kn" : "en";
    const root = document.documentElement;
    root.classList.remove("lang-en", "lang-kn");
    root.classList.add("lang-" + l);
    root.setAttribute("lang", l);
    try { localStorage.setItem("biodata-lang", l); } catch (e) {}
  });
})();

/* ---------------------------------------------------------
   2. Highlight the current section in the navigation
   --------------------------------------------------------- */
const navLinks = [...document.querySelectorAll(".nav-links a")];
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => io.observe(s));
}

/* ---------------------------------------------------------
   3. Photo lightbox (click, arrows, keyboard, swipe)
   --------------------------------------------------------- */
(function lightbox() {
  const items = [...document.querySelectorAll(".gallery .g-item img")];
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lb-img");
  const count = document.getElementById("lb-count");
  if (!items.length || !box) return;
  let index = 0, lastFocus = null;

  function show(i, animate) {
    index = (i + items.length) % items.length;
    const apply = () => {
      img.src = items[index].src;
      img.alt = items[index].alt;
      count.textContent = (index + 1) + " / " + items.length;
      img.classList.remove("fading");
    };
    if (animate) { img.classList.add("fading"); setTimeout(apply, 200); } else apply();
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i, false);
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add("open"));
    document.body.style.overflow = "hidden";
    box.querySelector(".lb-close").focus();
  }
  function close() {
    box.classList.remove("open");
    setTimeout(() => { box.hidden = true; }, 250);
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  items.forEach((el, i) => {
    const fig = el.closest(".g-item");
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", "View " + el.alt + " larger");
    fig.addEventListener("click", () => open(i));
    fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); } });
  });
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", () => show(index - 1, true));
  box.querySelector(".lb-next").addEventListener("click", () => show(index + 1, true));
  box.addEventListener("click", e => { if (e.target === box || e.target.classList.contains("lb-stage")) close(); });
  document.addEventListener("keydown", e => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1, true);
    if (e.key === "ArrowRight") show(index + 1, true);
  });
  let startX = null;
  box.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) show(index + (dx < 0 ? 1 : -1), true);
    startX = null;
  });
})();

/* ---------------------------------------------------------
   4. Download Biodata as PDF
   The PDF is built from the details already on this page,
   so you only ever update index.html.
   --------------------------------------------------------- */
const toastEl = document.getElementById("toast");
function toast(msg, ms) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove("show"), ms || 2500);
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Splits an element into its English text and its Kannada (.kn) text
function splitLang(el) {
  if (!el) return { en: "", kn: "" };
  const c = el.cloneNode(true);
  const knEl = c.querySelector(".kn");
  const kn = knEl ? knEl.textContent.trim() : "";
  if (knEl) knEl.remove();
  c.querySelectorAll("svg").forEach(s => s.remove());
  return { en: c.textContent.replace(/\s+/g, " ").trim(), kn };
}

function buildPdfLayout() {
  const L = currentLang();                       // PDF follows the selected language
  const pick = o => (L === "kn" && o.kn) ? o.kn : o.en;
  const navy = "#1B2A4A", orange = "#D9772B", gold = "#B8925A", line = "#ECE5D8";
const serif = L === "kn" ? "'Noto Serif Kannada', serif" : "Verdana, Geneva, Tahoma, sans-serif";
  const sans = L === "kn" ? "'Noto Sans Kannada', 'Mulish', sans-serif" : "'Mulish', Arial, sans-serif";

  const sections = [...document.querySelectorAll("table[data-pdf]")].map(t => ({
    title: splitLang(t.closest("section").querySelector("h2")),
    rows: [...t.querySelectorAll("tr")].map(r => [splitLang(r.querySelector("th")), splitLang(r.querySelector("td"))])
  }));
  const contactTitle = splitLang(document.querySelector("#contact h2"));
  const phones = [...document.querySelectorAll(".js-phone")].map(p => p.textContent.trim());
  const photo = document.getElementById("primary-photo");
  const [personal, ...rest] = sections;
  const name = pick(personal.rows[0][1]);
  const T = L === "kn"
    ? { title: "ವಿವಾಹ ಸ್ವವಿವರ", bless: "|| ಶ್ರೀ ಕಾಲಭೈರವ ಪ್ರಸನ್ನ ||&nbsp;&nbsp;&nbsp;|| ಶ್ರೀ ಲಕ್ಷ್ಮೀ ದೇವಿ ಪ್ರಸನ್ನ ||", phone: "ದೂರವಾಣಿ" }
    : { title: "Matrimonial Biodata", bless: "|| Sri KalaBhairava Prasanna ||&nbsp;&nbsp;&nbsp;|| Sri Lakshmi Devi Prasanna ||", phone: "PHONE" };

  const heading = t => `
    <div style="display:flex;align-items:center;gap:10px;margin:0 0 7px;">
      <div style="font-family:${serif};font-size:${L === "kn" ? 16 : 19}px;font-weight:700;color:${navy};white-space:nowrap;">${esc(pick(t))}</div>
      <div style="flex:1;height:1px;background:${gold};opacity:.6;"></div>
    </div>`;
  const table = rows => `
    <table style="width:100%;border-collapse:collapse;font-family:${sans};font-size:12px;">
      ${rows.map((r, i) => {
        const bt = i ? `border-top:1px solid ${line};` : "";
        return `<tr>
          <td style="width:38%;padding:5px 11px;color:#2E4170;font-weight:700;background:#FBF8F2;${bt}">${esc(pick(r[0]))}</td>
          <td style="padding:5px 11px;color:#2B2B2B;font-weight:500;${bt}">${esc(pick(r[1]))}</td></tr>`;
      }).join("")}
    </table>`;
  const block = inner => `<div style="border:1px solid ${line};border-top:3px solid ${gold};border-radius:8px;overflow:hidden;">${inner}</div>`;

  const el = document.createElement("div");
  el.style.cssText = "width:794px;background:#fff;";
  el.innerHTML = `
  <div style="width:794px;height:1122px;box-sizing:border-box;padding:26px;background:#fff;">
   <div style="border:1.5px solid ${gold};padding:5px;height:100%;box-sizing:border-box;">
    <div style="border:1px solid #E9DCC4;height:100%;box-sizing:border-box;padding:20px 32px 14px;display:flex;flex-direction:column;">
      <div style="text-align:center;">
        <div style="font-family:${serif};font-size:${L === "kn" ? 13 : 14}px;font-weight:600;color:${gold};">${T.bless}</div>
        <div style="font-family:${serif};font-size:${L === "kn" ? 28 : 33}px;font-weight:700;color:${orange};line-height:1.25;margin-top:10px;">${T.title}</div>
        <div style="font-family:${serif};font-size:${L === "kn" ? 18 : 23}px;font-weight:700;color:${navy};margin-top:4px;">${esc(name)}</div>
        <div style="width:90px;height:2px;background:${orange};margin:10px auto 16px;opacity:.85;"></div>
      </div>
      <div style="display:flex;gap:20px;align-items:flex-start;">
        <div style="flex:1;">${heading(personal.title)}${block(table(personal.rows))}</div>
        <div style="width:186px;flex:none;padding-top:30px;">
          <div style="border:1px solid ${gold};padding:5px;border-radius:10px;">
            <div style="width:174px;height:218px;border-radius:7px;overflow:hidden;background:#F6F1E8;">
              <div style="width:100%;height:100%;background-image:url('${photo ? photo.src : ""}');background-size:cover;background-position:center 15%;"></div>
            </div>
          </div>
        </div>
      </div>
      ${rest.map(t => `<div style="margin-top:14px;">${heading(t.title)}${block(table(t.rows))}</div>`).join("")}
      <div style="margin-top:14px;">${heading(contactTitle)}
        ${block(`<div style="display:flex;">
          ${phones.map((p, i) => `<div style="flex:1;padding:9px 14px;${i ? `border-left:1px solid ${line};` : ""}">
            <div style="font-family:${sans};font-size:11px;color:#6B6B6B;">${T.phone} ${i + 1}</div>
            <div style="font-family:'Mulish',Arial,sans-serif;font-size:16px;font-weight:700;color:${navy};margin-top:2px;">${esc(p)}</div></div>`).join("")}
        </div>`)}
      </div>
      <div style="margin-top:auto;padding-top:10px;text-align:center;font-family:'Cormorant Garamond',Georgia,serif;font-size:13px;color:${gold};">
        ${esc(location.host ? location.host : "")}
      </div>
    </div>
   </div>
  </div>`;
  return el;
}

async function downloadPdf(btn) {
  if (typeof window.html2pdf !== "function") {
    // Fallback: browser print dialog → "Save as PDF"
    toast((currentLang() === "kn" ? "ಮುದ್ರಣ ವಿಂಡೋದಲ್ಲಿ “Save as PDF” ಆಯ್ಕೆಮಾಡಿ." : "Choose “Save as PDF” in the print window."), 4000);
    window.print();
    return;
  }
  const buttons = document.querySelectorAll(".js-download-pdf");
  buttons.forEach(b => (b.disabled = true));
  toast((currentLang() === "kn" ? "PDF ಸಿದ್ಧವಾಗುತ್ತಿದೆ…" : "Preparing your PDF…"), 8000);
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const el = buildPdfLayout();
        const worker = window.html2pdf().set({
      margin: 0,
      filename: PDF_FILE_NAME,
      image: { type: "jpeg", quality: 0.95 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff", x: 0, y: 0, scrollX: 0, scrollY: 0, width: 794, windowWidth: 794 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: [] }
    }).from(el);
    const ua = navigator.userAgent || "";
    const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|Snapchat|; wv\)|GSA\//i.test(ua);
    const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (inApp || iOS) {
      // Phones and in-app browsers often block downloads: share the PDF or open it instead
      const blob = await worker.outputPdf("blob");
      const file = new File([blob], PDF_FILE_NAME, { type: "application/pdf" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: PDF_FILE_NAME }); return; }
        catch (e) { if (e && e.name === "AbortError") return; }
      }
      toast((currentLang() === "kn" ? "PDF ತೆರೆಯುತ್ತಿದೆ – ಉಳಿಸಲು Share ಒತ್ತಿ." : "Opening PDF – tap Share to save it."), 5000);
      window.location.href = URL.createObjectURL(blob);
      return;
    }
    await worker.save();
    toast((currentLang() === "kn" ? "PDF ಡೌನ್‌ಲೋಡ್ ಆಯಿತು." : "PDF downloaded."));
  } catch (err) {
    console.error(err);
    toast((currentLang() === "kn" ? "PDF ರಚಿಸಲಾಗಲಿಲ್ಲ – ಮುದ್ರಣ ತೆರೆಯಲಾಗುತ್ತಿದೆ." : "Could not create the PDF here – opening print instead."), 4000);
    window.print();
  } finally {
    buttons.forEach(b => (b.disabled = false));
  }
}
document.querySelectorAll(".js-download-pdf").forEach(b => b.addEventListener("click", () => downloadPdf(b)));
