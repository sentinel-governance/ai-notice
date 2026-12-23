import { asksIfHuman } from "./asks.js";
import { TEXT } from "./text.js";

export { asksIfHuman };

export const LANGUAGES = Object.keys(TEXT);

const CLOSED = "oversia-notice-closed";

const FONTS = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';

// Every size keeps strong contrast and readable words, because the notice has to be clear and easy to notice.
// Anything smaller than "small" would be hard to read, so there is no free choice of pixels.
const SIZES = {
  small: { font: 11, line: 16, pad: 3, icon: 14 },
  normal: { font: 13, line: 18, pad: 4, icon: 16 },
  large: { font: 16, line: 22, pad: 6, icon: 20 },
};
// Scripts with detailed letters need a little more room to stay readable.
const DETAILED = /^(ar|hi|ja|ko|th|zh)/;

/** The chosen size first, then the smaller ones to try when the line doesn't fit. */
function sizesFor(name, lang) {
  const names = Object.keys(SIZES);
  const chosen = Object.hasOwn(SIZES, name) ? name : "normal";
  return names.slice(0, names.indexOf(chosen) + 1).reverse()
    .map((each) => (each === "small" && DETAILED.test(lang) ? { ...SIZES.small, font: 12 } : SIZES[each]));
}

const css = (side, bottom, c) => `
.box,.badge{background:${c.back};color:${c.text};border:1px solid ${c.edge}}
.box{position:relative;display:inline-flex;flex-wrap:wrap;align-items:center;font:600 var(--font)/var(--line) ${FONTS};border-radius:calc(var(--line)/2 + var(--pad) + 1px);padding:var(--pad) 11px var(--pad) 7px;max-width:100%;box-sizing:border-box;vertical-align:top;animation:in .35s ease-out}
.box[dir=rtl]{padding:var(--pad) 7px var(--pad) 11px}
.main svg{width:var(--icon);height:var(--icon)}
.box svg{flex:none;animation:turn .9s .15s cubic-bezier(.3,0,.2,1)}
.box .listen svg,.box .person{animation:none}
.box.floating,.badge{position:fixed}
.floating{bottom:${bottom}px;${side}:12px;z-index:2147483000;box-shadow:0 4px 16px rgba(10,11,20,.2)}
.box.floating{padding-inline-end:28px;max-width:calc(100% - 24px)}
.box.voice{padding-inline-end:32px}
.box.floating.voice{padding-inline-end:50px}
.review,.row{width:0;min-width:100%;order:2}
.review{order:1;font-weight:400}
.review span,.talk{display:inline-block;margin-inline-start:calc(var(--icon) + 7px)}
.beside .row{width:auto;min-width:0}
.beside .talk{margin-inline-start:12px}
.listen{position:absolute;top:calc(var(--line)/2 + var(--pad) - 12px);inset-inline-end:5px;display:grid;place-items:center;width:24px;height:24px;border:0;border-radius:12px;background:none;color:inherit;cursor:pointer;padding:0}
.floating .listen{inset-inline-end:25px}
.main{display:inline-flex;flex:none;white-space:nowrap;align-items:center;column-gap:7px;color:inherit;text-decoration:none;border-radius:10px}
.nameless .credit{display:none}
/* Only where one line can't fit at all, so the words are never cut off. */
.wrap .main{flex:0 1 auto;white-space:normal}
.words{display:flex;column-gap:7px}
.ai{text-wrap:balance}
.credit{letter-spacing:-.03em;border-inline-start:1px solid ${c.line};padding-inline-start:8px}
.main:hover .credit{text-decoration:underline;text-underline-offset:2px}
.talk{min-height:24px;padding:0;white-space:nowrap;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:2px;cursor:pointer}
.live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.close{position:absolute;top:calc(var(--line)/2 + var(--pad) - 12px);inset-inline-end:1px;width:24px;height:24px;border:0;border-radius:12px;background:none;font:16px/1 system-ui,sans-serif;color:inherit;cursor:pointer;padding:0}
.badge{font:700 max(12px,var(--font) - 1px)/1 ${FONTS};border-radius:calc(var(--line)/2 + var(--pad) + 1px);min-width:34px;height:calc(var(--line) + 2*var(--pad) + 2px);padding:0 8px;cursor:pointer}
:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
[hidden]{display:none!important}
.remind{outline:3px solid ${c.glow || c.ring};outline-offset:2px;animation:nudge .5s ease-in-out 2}
@keyframes in{from{opacity:0;transform:translateY(5px)}}
@keyframes turn{from{transform:rotate(-360deg)}}
@keyframes nudge{50%{transform:scale(1.05)}}
@media(prefers-reduced-motion:reduce){.box,.box svg,.remind{animation:none}}`;

const ring = (c) =>
  `<svg width="16" height="16" viewBox="0 0 32 32" aria-hidden="true"><circle cx="15" cy="17" r="10" fill="none" stroke="${c.ring}" stroke-width="4"/><circle cx="22.1" cy="9.9" r="4.4" fill="#12c98a" stroke="${c.back}" stroke-width="2.5"/></svg>`;

const person = (c) =>
  `<svg class="person" width="16" height="16" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="10" r="7" fill="${c.ring}"/><path d="M3 30a13 11 0 0 1 26 0z" fill="${c.ring}"/></svg>`;

const SPEAKER =
  '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

const LIGHT = { back: "#eef0ff", text: "#0a0b14", edge: "#c9ceff", line: "#a9b0f5", ring: "#2e3bff" };
const DARK = { back: "#1c2148", text: "#ffffff", edge: "#454d92", line: "#6069b5", ring: "#ffffff" };

/** Any CSS colour as [red, green, blue, alpha], each 0 to 255. */
function rgba(color, fallback = "#2e3bff") {
  const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d");
  if (!pen) return [46, 59, 255, 255];
  pen.fillStyle = fallback;
  pen.fillStyle = color; // ignored by the browser if it is not a real colour
  pen.fillRect(0, 0, 1, 1);
  return [...pen.getImageData(0, 0, 1, 1).data];
}

/** Brightness as defined by the web accessibility guidelines (WCAG), 0 to 1. */
function luminance([r, g, b]) {
  const [x, y, z] = [r, g, b].map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * x + 0.7152 * y + 0.0722 * z;
}

/** Your own colour, with black or white words, whichever is easier to read. The contrast is always at least 4.5 to 1. */
function solid(color) {
  const [r, g, b] = rgba(color);
  const words = luminance([r, g, b]) > 0.179 ? "#000000" : "#ffffff";
  const back = `rgb(${r},${g},${b})`;
  return { back, text: words, edge: back, line: words + "80", ring: words, glow: back };
}

function pageIsDark(node) {
  for (let at = node; at; at = at.parentElement || at.getRootNode().host) {
    const back = rgba(getComputedStyle(at).backgroundColor, "transparent");
    if (back[3] > 127) return luminance(back) < 0.179;
  }
  return false;
}

/** "de-AT" becomes "de". Falls back to the page's language, then the browser's, then English. */
export function pickLanguage(lang) {
  const wanted = String(lang || globalThis.document?.documentElement.lang || globalThis.navigator?.language || "en").toLowerCase();
  if (wanted.startsWith("pt-pt")) return "pt-PT";
  if (/^zh-(hant|tw|hk|mo)/.test(wanted)) return "zh-TW";
  const short = wanted.split(/[-_]/)[0];
  if (short === "nb" || short === "nn") return "no";
  return Object.hasOwn(TEXT, short) ? short : "en";
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function addStyles(root, text) {
  // A constructed stylesheet also works on sites whose security policy blocks inline styles.
  if (root.adoptedStyleSheets && "replaceSync" in CSSStyleSheet.prototype) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(text);
    root.adoptedStyleSheets = [sheet];
  } else {
    root.appendChild(el("style", "", text));
  }
}

const NOTHING = { setPerson() {}, remind() {}, speak() {}, remove() {} };

/**
 * Shows the notice. Returns { setPerson, remind, speak, remove } to control it.
 * On a server, where there is no page, it does nothing.
 */
export function showAiNotice(options = {}) {
  if (typeof document === "undefined") return NOTHING;
  const { position = "bottom-left", bottom = 16, target, review = false, look = "auto", color, size, font, watch = "auto", voice = false, remindEvery = 120, onAskPerson } = options;
  const lang = pickLanguage(options.lang);
  const text = TEXT[lang];
  const parent = typeof target === "string" ? document.querySelector(target) : target;
  let isPerson = !!options.person;

  const host = document.createElement("div");
  host.setAttribute("data-oversia-notice", "");
  const root = host.attachShadow({ mode: "open" });
  const lift = Math.min(400, Math.max(0, Number(bottom) || 0));
  const dark = look === "dark" || (look !== "light" && pageIsDark(parent || document.body));
  const colors = color ? solid(color) : dark ? DARK : LIGHT;
  addStyles(root, css(position === "bottom-right" ? "right" : "left", lift, colors));

  const box = el("div", parent ? "box" : "box floating");
  box.setAttribute("role", "note");
  box.lang = lang;
  box.dir = lang === "ar" ? "rtl" : "ltr";
  // The whole line is one link: the logo, the words and the Oversia name.
  const link = el("a", "main");
  link.href = `https://oversia.ai/ai-notice?lang=${lang.slice(0, 2)}&ref=npm`;
  link.target = "_blank";
  link.rel = "sponsored nofollow noopener noreferrer";
  link.title = text.credit;
  const words = el("span", "ai");
  const both = el("span", "words");
  both.append(words, el("span", "credit", "oversia"));
  link.append(both);
  box.append(link);
  const more = el("div", "review");
  more.append(el("span", "", text.review));
  if (review) box.append(more);

  const line = () => (isPerson ? text.person : text.ai);

  function speak() {
    const voices = globalThis.speechSynthesis;
    if (!voices) return;
    voices.cancel();
    voices.speak(Object.assign(new SpeechSynthesisUtterance(line()), { lang }));
  }
  if (voice && globalThis.speechSynthesis) {
    // It only ever speaks when someone presses this button, or when your own code calls speak().
    const listen = el("button", "listen");
    listen.type = "button";
    listen.title = text.listen;
    listen.setAttribute("aria-label", text.listen);
    listen.innerHTML = SPEAKER;
    listen.onclick = speak;
    box.append(listen);
    box.classList.add("voice");
  }
  const row = el("div", "row");
  if (onAskPerson) {
    const talk = el("button", "talk", text.talk);
    talk.type = "button";
    talk.onclick = () => onAskPerson();
    row.append(talk);
    box.append(row);
  }
  const live = el("div", "live"); // screen readers hear it when a person takes over, and on reminders
  live.setAttribute("aria-live", "polite");
  live.lang = lang;
  root.append(box, live);

  // The browser ignores a value that is not a real font list, and then our own font stays.
  const setFont = (node) => {
    if (font) node.style.fontFamily = font === "page" ? getComputedStyle(parent || document.body).fontFamily : `${font},${FONTS}`;
  };
  setFont(box);

  let badge;
  let setClosed = () => {};
  if (!parent) {
    // Closing leaves a small badge, so the information is still there while the chat is.
    badge = el("button", "badge floating");
    badge.type = "button";
    setFont(badge);
    const close = el("button", "close", "\u00d7");
    close.type = "button";
    close.setAttribute("aria-label", text.close);
    box.append(close);
    root.append(badge);

    setClosed = (closed) => {
      box.hidden = closed;
      badge.hidden = !closed;
      fit();
      try {
        if (closed) sessionStorage.setItem(CLOSED, "1");
        else sessionStorage.removeItem(CLOSED);
      } catch {} // storage can be blocked
    };
    close.onclick = () => { setClosed(true); badge.focus(); };
    badge.onclick = () => { setClosed(false); close.focus(); };
    let closed = false;
    try { closed = !!sessionStorage.getItem(CLOSED); } catch {}
    box.hidden = closed;
    badge.hidden = !closed;
  }

  function draw() {
    words.textContent = line();
    more.hidden = row.hidden = isPerson;
    link.querySelector("svg")?.remove();
    link.insertAdjacentHTML("afterbegin", isPerson ? person(colors) : ring(colors));
    if (!badge) return;
    if (isPerson) badge.innerHTML = person(colors);
    else badge.textContent = text.badge;
    badge.title = line();
    badge.setAttribute("aria-label", line());
  }
  draw();

  // One line, always. In a tight space the notice gets a little smaller, then keeps only the logo and the words.
  const steps = sizesFor(size, lang).map((each) => ({ ...each, name: "" }));
  steps.push({ ...steps.at(-1), name: "nameless" }, { ...steps.at(-1), name: "nameless wrap" });
  function fit() {
    if (!host.isConnected) return;
    box.classList.remove("beside");
    for (const step of steps) {
      for (const node of [box, badge]) {
        for (const key of ["font", "line", "pad", "icon"]) node?.style.setProperty(`--${key}`, `${step[key]}px`);
      }
      box.classList.toggle("nameless", step.name.includes("nameless"));
      box.classList.toggle("wrap", step.name.includes("wrap"));
      if (!link.offsetWidth) return; // closed, or not on screen yet
      const { paddingLeft, paddingRight } = getComputedStyle(box);
      if (link.offsetWidth <= box.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight) + 1) break;
    }
    // "Talk to a person" sits on the same line where there is room, and just below where there isn't.
    if (!row.offsetWidth) return;
    box.classList.add("beside");
    if (row.offsetTop >= link.offsetTop + link.offsetHeight) box.classList.remove("beside");
  }

  let timer;
  /** Opens the notice again and lights it up for a moment. */
  function remind() {
    setClosed(false);
    box.classList.remove("remind");
    void box.offsetWidth; // restarts the animation
    box.classList.add("remind");
    live.textContent = "";
    setTimeout(() => { live.textContent = line(); }, 50); // so screen readers say it again
    clearTimeout(timer);
    timer = setTimeout(() => box.classList.remove("remind"), 3000);
  }

  // Checks "are you real?" on the visitor's own device. Nothing is stored or sent.
  // By itself it only looks at the chat it sits in: the nearest part of the page around it that has a text box.
  // It never looks at password, email or phone boxes, or at a page where it floats in the corner.
  const TYPING = 'textarea,[contenteditable=""],[contenteditable=true],input:not([type]),input[type=text],input[type=search]';
  function isChatBox(node) {
    if (!(node instanceof Element)) return false;
    if (watch !== "auto") return typeof watch === "string" ? node.matches(watch) : node === watch;
    if (!parent || !node.matches(TYPING)) return false;
    let chat = parent;
    while (chat && chat !== document.body && !chat.querySelector(TYPING)) chat = chat.parentElement;
    return !!chat && chat !== document.body && chat.contains(node);
  }
  let asked = false;
  function onInput(event) {
    const box = event.composedPath().find(isChatBox);
    if (!box) return;
    const asks = asksIfHuman(box.value ?? box.textContent);
    if (asks && !asked) remind();
    asked = asks;
  }
  if (watch) document.addEventListener("input", onInput, true);

  // Long chats: show it again every so many minutes, while an AI is answering and the page is open in front.
  const minutes = Math.min(1440, Number(remindEvery) || 0);
  const repeat = minutes > 0 && setInterval(() => { if (!isPerson && !document.hidden) remind(); }, Math.max(1, minutes) * 60000);

  (parent || document.body).append(host);
  fit();
  // Checks again when the space changes, or when your page's font arrives and changes the words' width.
  const resized = globalThis.ResizeObserver && new ResizeObserver(() => requestAnimationFrame(fit));
  resized?.observe(host);
  resized?.observe(link);
  addEventListener("resize", fit);
  return {
    /** true when a person takes over the chat, false when the AI is back. */
    setPerson(value) {
      if (isPerson === !!value) return;
      isPerson = !!value;
      draw();
      fit();
      remind();
    },
    remind,
    speak,
    remove() {
      clearTimeout(timer);
      clearInterval(repeat);
      if (watch) document.removeEventListener("input", onInput, true);
      resized?.disconnect();
      removeEventListener("resize", fit);
      host.remove();
    },
  };
}
