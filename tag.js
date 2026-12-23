// Importing this file adds the <oversia-ai-notice> tag, for plain HTML, Vue, Svelte, Angular and others.
import { showAiNotice } from "./index.js";

const NAME = "oversia-ai-notice";
// On a server there is no HTMLElement, so this file does nothing there.
const Base = globalThis.HTMLElement ?? class {};

class AiNoticeElement extends Base {
  static observedAttributes = ["person", "lang", "look", "color", "size", "font", "position", "bottom", "watch", "voice", "review", "remind-every", "ask-person", "floating"];

  connectedCallback() {
    this.draw();
  }

  disconnectedCallback() {
    this.notice?.remove();
    this.notice = null;
  }

  attributeChangedCallback(name) {
    if (!this.notice) return;
    if (name === "person") this.notice.setPerson(this.on("person"));
    else this.draw();
  }

  /** An attribute counts as on when it is there, unless it says "false". */
  on(name) {
    return this.hasAttribute(name) && this.getAttribute(name) !== "false";
  }

  draw() {
    this.notice?.remove();
    const read = (name) => this.getAttribute(name) || undefined;
    this.notice = showAiNotice({
      target: this.on("floating") ? undefined : this,
      person: this.on("person"),
      voice: this.on("voice"),
      review: this.on("review"),
      lang: read("lang"),
      look: read("look"),
      color: read("color"),
      size: read("size"),
      font: read("font"),
      position: read("position"),
      bottom: read("bottom"),
      watch: this.getAttribute("watch") === "false" ? false : read("watch"),
      remindEvery: read("remind-every"),
      onAskPerson: this.on("ask-person") ? () => this.dispatchEvent(new CustomEvent("ask-person", { bubbles: true, composed: true })) : undefined,
    });
  }

  remind() {
    this.notice?.remind();
  }

  speak() {
    this.notice?.speak();
  }
}

if (globalThis.customElements && !customElements.get(NAME)) customElements.define(NAME, AiNoticeElement);
