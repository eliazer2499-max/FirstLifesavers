/* =====================================================================
   FIRST LIFESAVERS ISRAEL: PAGE SETTINGS
   Update phoneNumber / whatsappNumber / email here anytime on GitHub.
   ===================================================================== */
const ISRAEL_CONFIG = {
  phoneNumber: "(646) 626-4996",
  whatsappNumber: "(646) 626-4996",
  email: "firstlifesavers@gmail.com",
  businessName: "First LifeSavers"
};

const HE_VALUES = {
  "First Aid": "עזרה ראשונה (First Aid)",
  "CPR & AED": "החייאה ודפיברילטור (CPR & AED)",
  "BLS for Healthcare Providers": "BLS לאנשי רפואה ומקצוע",
  "EMR": "EMR — מגיש עזרה ראשונה מתקדם",
  "Lifeguard": "קורס הצלה (Lifeguard)",
  "Not sure yet, please advise": "עדיין לא בטוח — אשמח לייעוץ",
  "Men": "גברים",
  "Women": "נשים",
  "Hebrew": "עברית",
  "Yiddish": "יידיש",
  "English": "אנגלית",
  "Just me": "רק אני",
  "A small group (2–10)": "קבוצה קטנה (2–10)",
  "A larger group (10+)": "קבוצה גדולה (10+)",
  "Shul": "בית כנסת",
  "School / mosad": "בית ספר / ישיבה / מוסד",
  "Office / business": "משרד / עסק",
  "Home": "בית",
  "Camp": "קעמפ",
  "Other / not sure": "אחר / עדיין לא בטוח"
};

function cleanNumber(n) {
  const digits = String(n || "").replace(/[\s()+\-.]/g, "");
  if (/^\d{10}$/.test(digits)) return "1" + digits;
  return /^\d{7,15}$/.test(digits) ? digits : "";
}
function cleanEmail(e) {
  const v = String(e || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "";
  return v;
}
function displayNumber(n) {
  const d = cleanNumber(n);
  if (/^1\d{10}$/.test(d)) return "(" + d.slice(1, 4) + ") " + d.slice(4, 7) + "-" + d.slice(7);
  return d ? "+" + d : "";
}
function tv(val) {
  return HE_VALUES[val] || val || "";
}
function buildHebrewMessage(d) {
  const lines = [
    "שלום First LifeSavers,",
    "",
    "אני מעוניין/ת להזמין קורס בישראל (firstlifesavers.com/israel).",
    "",
    "שם: " + (d.name || "").trim(),
    "קורס: " + tv(d.course),
    "קורס עבור: " + tv(d.classFor),
    "שפה: " + tv(d.language),
    "משתתפים: " + tv(d.group),
    "מיקום: " + tv(d.where)
  ];
  if (d.when && d.when.trim()) lines.push("עיר / זמנים מועדפים: " + d.when.trim());
  if (d.notes && d.notes.trim()) lines.push("", "הערות: " + d.notes.trim());
  lines.push("", "אשמח לפרטים, מועדים ומחירים. תודה רבה!");
  return lines.join("\n");
}
function buildTelLink(cfg) {
  return "tel:+" + cleanNumber(cfg.phoneNumber);
}
function buildSmsLink(cfg, text) {
  const num = cleanNumber(cfg.phoneNumber);
  return "sms:+" + num + (text ? "?&body=" + encodeURIComponent(text) : "");
}
function buildWhatsAppLink(cfg, text) {
  const num = cleanNumber(cfg.whatsappNumber);
  return "https://wa.me/" + num + (text ? "?text=" + encodeURIComponent(text) : "");
}
function buildMailtoLink(cfg, data, text) {
  const to = cleanEmail(cfg.email);
  const subject = "הזמנת קורס בישראל: " + tv(data.course) + " (" + tv(data.classFor) + ")";
  return "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
}

document.documentElement.classList.remove("no-js");

function startIsraelPage() {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Header scroll & mobile nav */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const menuBtn = $("#menu-btn");
  const closeMenu = () => {
    header.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  };
  menuBtn.addEventListener("click", () => {
    const open = !header.classList.contains("open");
    header.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("#site-nav a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  /* Hero background video */
  const hv = $("#hero-video");
  if (hv) {
    const tall = window.matchMedia("(max-aspect-ratio: 4/5)").matches;
    hv.poster = tall ? hv.dataset.posterTall : hv.dataset.posterWide;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (!reduceMotion && !saveData) {
      hv.src = tall ? hv.dataset.tall : hv.dataset.wide;
      hv.preload = "auto";
      const p = hv.play();
      if (p && p.catch) p.catch(() => {});
    }
  }

  /* Contact configuration */
  const hasPhone = !!cleanNumber(ISRAEL_CONFIG.phoneNumber);
  const hasWa = !!cleanNumber(ISRAEL_CONFIG.whatsappNumber);
  const email = cleanEmail(ISRAEL_CONFIG.email);
  const telHref = hasPhone ? buildTelLink(ISRAEL_CONFIG) : "";
  const smsHref = hasPhone ? buildSmsLink(ISRAEL_CONFIG, "") : "";
  const waHref = hasWa ? buildWhatsAppLink(ISRAEL_CONFIG, "") : "";
  const mailHref = email ? "mailto:" + email : "";

  function setLink(id, href) {
    const el = $(id);
    if (!el) return;
    el.hidden = !href;
    if (href) el.href = href;
    const li = el.closest(".contact-lines li");
    if (li) li.hidden = !href;
  }
  setLink("#sh-call", telHref);
  setLink("#sh-text", smsHref);
  setLink("#sh-wa", waHref);
  ["#direct-email", "#fc-mail"].forEach(id => setLink(id, mailHref));
  $$("#direct-email-v, #fc-mail-v").forEach(el => { el.textContent = email; });

  const anyNumber = hasPhone || hasWa;
  const mainNum = hasPhone ? ISRAEL_CONFIG.phoneNumber : ISRAEL_CONFIG.whatsappNumber;
  $$("#direct-number, #fc-v, #sheet-number").forEach(el => {
    el.textContent = anyNumber ? displayNumber(mainNum) : "";
  });
  ["#number-btn", "#fc-number"].forEach(id => {
    const el = $(id);
    if (el) {
      el.hidden = !anyNumber;
      const li = el.closest("li");
      if (li) li.hidden = !anyNumber;
    }
  });
  $("#direct").hidden = !(anyNumber || email);
  $("#footer-contact").hidden = !(anyNumber || email);

  /* Contact dialog sheet */
  const sheet = $("#sheet");
  let lastFocus = null;
  function openSheet(ev) {
    lastFocus = ev && ev.currentTarget;
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
    document.body.classList.add("sheet-open");
  }
  function closeSheet() {
    if (sheet.close && sheet.open) sheet.close();
    else { sheet.removeAttribute("open"); document.body.classList.remove("sheet-open"); }
  }
  sheet.addEventListener("close", () => {
    document.body.classList.remove("sheet-open");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  });
  $$("[data-sheet]").forEach(b => b.addEventListener("click", openSheet));
  sheet.addEventListener("click", e => { if (e.target === sheet) closeSheet(); });
  $("#sheet-cancel").addEventListener("click", closeSheet);
  $$(".sheet-opt").forEach(a => a.addEventListener("click", () => setTimeout(closeSheet, 50)));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && sheet.hasAttribute("open")) closeSheet(); });

  /* Booking form */
  const form = $("#book-form");
  const courseSel = $("#f-course");
  $$("[data-course]").forEach(a => {
    a.addEventListener("click", () => {
      courseSel.value = a.dataset.course;
      check("course", true);
    });
  });

  function setOpen(wrap, open) {
    wrap.classList.toggle("is-open", open);
    if (open) wrap.removeAttribute("inert"); else wrap.setAttribute("inert", "");
  }
  const more = $("#more"), moreBtn = $("#more-toggle");
  setOpen(more, false);
  moreBtn.addEventListener("click", () => {
    const open = moreBtn.getAttribute("aria-expanded") !== "true";
    moreBtn.setAttribute("aria-expanded", String(open));
    setOpen(more, open);
    if (open) setTimeout(() => $("#f-when").focus({ preventScroll: true }), 250);
  });

  const readyWrap = $("#ready-wrap"), ready = $("#ready"), readyText = $("#ready-text");
  const wa = $("#wa-link"), mail = $("#mail-link"), sms = $("#sms-link"), call = $("#call-link");
  const copyBtn = $("#copy-btn"), copyLabel = $("#copy-label"), prepLabel = $("#prepare-label");
  setOpen(readyWrap, false);
  sms.hidden = !hasPhone;
  call.hidden = !hasPhone;
  wa.hidden = !hasWa;
  mail.hidden = !email;
  if (hasPhone) call.href = telHref;

  function check(id, ok) {
    const f = $("#f-" + id), e = $("#err-" + id);
    f.classList.toggle("invalid", !ok);
    f.setAttribute("aria-invalid", String(!ok));
    e.hidden = ok;
    return ok;
  }

  function showMessage(d, scroll) {
    const text = buildHebrewMessage(d);
    readyText.textContent = text;
    readyText.dir = "rtl";
    wa.href = buildWhatsAppLink(ISRAEL_CONFIG, text);
    mail.href = buildMailtoLink(ISRAEL_CONFIG, d, text);
    if (hasPhone) sms.href = buildSmsLink(ISRAEL_CONFIG, text);
    prepLabel.textContent = "עדכן את ההודעה שלי";
    setOpen(readyWrap, true);
    if (scroll) {
      ready.focus({ preventScroll: true });
      setTimeout(() => ready.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" }), reduceMotion ? 0 : 260);
    }
  }

  form.addEventListener("submit", ev => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(form).entries());
    const ok = [check("name", !!(d.name || "").trim()), check("course", !!d.course)].every(Boolean);
    if (!ok) {
      (form.querySelector(".invalid") || form).focus();
      return;
    }
    showMessage(d, true);
  });

  ["name", "course"].forEach(id => {
    $("#f-" + id).addEventListener("input", () => {
      if ($("#f-" + id).classList.contains("invalid")) check(id, true);
    });
  });

  copyBtn.addEventListener("click", async () => {
    let copied = true;
    try {
      await navigator.clipboard.writeText(readyText.textContent);
    } catch (e) {
      copied = false;
    }
    copyLabel.textContent = copied ? "הועתק!" : "סמנו את הטקסט למעלה להעתקה";
    copyBtn.classList.toggle("done", copied);
    setTimeout(() => {
      copyLabel.textContent = "העתק הודעה";
      copyBtn.classList.remove("done");
    }, 2200);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startIsraelPage);
} else {
  startIsraelPage();
}
