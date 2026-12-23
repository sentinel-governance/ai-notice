export interface AiNoticeOptions {
  /** Two-letter language, such as "de". Defaults to the page's language. */
  lang?: string;
  /** Defaults to "bottom-left". */
  position?: "bottom-left" | "bottom-right";
  /** Pixels from the bottom, 0 to 400, to sit above a chat button. Defaults to 16. */
  bottom?: number;
  /** "auto" (the default) matches a light or dark page by itself. */
  look?: "auto" | "light" | "dark";
  /** Your brand colour, in any CSS form. The words turn black or white, whichever is easier to read. */
  color?: string;
  /** "small" is 24 pixels high, "normal" (the default) 28 and "large" 36. In a tight space it gets smaller, so it stays on one line. */
  size?: "small" | "normal" | "large";
  /** "page" uses your website's own font. Or name one that your page already has, such as "Georgia". */
  font?: "page" | (string & {});
  /** An element, or a CSS selector, to put the notice inside instead of floating it. */
  target?: string | Element | null;
  /** Adds "A person can review any decision." Only use it if that is true. */
  review?: boolean;
  /** Start with "You're chatting with a person." Change it later with setPerson(). */
  person?: boolean;
  /**
   * "auto" (the default) lights the notice up when a visitor asks "are you real?" in the chat it sits inside.
   * Or name your chat's text box, as an element or a CSS selector. false turns it off.
   */
  watch?: "auto" | false | (string & {}) | Element;
  /** Shows a small speaker button that reads the notice aloud. It never speaks by itself. */
  voice?: boolean;
  /** Lights the notice up again every so many minutes in a long chat, at least 1 and at most 1440. 120 by default. 0 turns it off. */
  remindEvery?: number;
  /** Adds a "Talk to a person" button that runs your function. Only use it if a person can really answer. */
  onAskPerson?: () => void;
}
export interface AiNoticeControls {
  /** true when a person takes over the chat, false when the AI is back. */
  setPerson(person: boolean): void;
  /** Opens the notice again and lights it up for a moment. */
  remind(): void;
  /** Reads the notice aloud. */
  speak(): void;
  remove(): void;
}
export function showAiNotice(options?: AiNoticeOptions): AiNoticeControls;
/** True when a message seems to ask whether it is a person or an AI. Covers common wordings in 35 languages, not every one. */
export function asksIfHuman(message: string): boolean;
export function pickLanguage(lang?: string): string;
export const LANGUAGES: string[];
