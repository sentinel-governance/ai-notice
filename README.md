# Free AI chatbot notice

Tell visitors they are chatting with an AI, in one small line that matches your site.

- **One line.** 28 pixels high, or 24 in the small size. In a tight space it gets smaller instead of wrapping
- **Fits in.** Light, dark or your brand colour, always readable
- **35 languages.** Follows your page's language
- **Private.** No cookies, no dependencies, nothing loaded from our servers

![Two chats side by side, without and with the notice](demo/notice.png)

Since 2 August 2026, the EU AI Act says people must be told when they are chatting with an AI. This notice helps you meet that rule.

## Add it

**Easiest: copy and paste.** Put these two lines where your chat is. Nothing to install.

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/sentinel-governance/ai-notice@v1.0.0/tag.js"></script>
<oversia-ai-notice></oversia-ai-notice>
```

Chat made by someone else, so you can't get inside it? Write `<oversia-ai-notice floating></oversia-ai-notice>` and it floats in the corner.

These lines load the notice from jsDelivr, a free public file host. To serve it from your own site instead, install it:

```sh
npm install oversia-ai-notice
```

**JavaScript**

```js
import { showAiNotice } from "oversia-ai-notice";

showAiNotice({ target: "#my-chat" });   // sits inside your chat window
showAiNotice();                         // or floats in the corner
```

**React and Next.js**

```jsx
import { AiNotice } from "oversia-ai-notice/react";

<AiNotice inline />   // sits inside your chat window
<AiNotice />          // or floats in the corner
```

**Vue, Svelte, Angular or plain HTML**

```js
import "oversia-ai-notice/tag";
```

```html
<oversia-ai-notice></oversia-ai-notice>            <!-- sits where you put it -->
<oversia-ai-notice floating></oversia-ai-notice>   <!-- or floats in the corner -->
```

Options become attributes, such as `color="#c2410c"`, `voice` or `remind-every="60"`. Add `ask-person` to show the "Talk to a person" button, which fires an `ask-person` event. Vue needs `isCustomElement: (tag) => tag === "oversia-ai-notice"`, and Angular needs `CUSTOM_ELEMENTS_SCHEMA`.

## Works by itself

It can't know which country a visitor is in, so everyone gets the careful version. Put it inside your chat window and you don't need to set anything.

- **Shows before the first message.** It appears as soon as you add it
- **Stays.** Closing the floating notice leaves a small AI badge
- **Notices "are you real?"** The line lights up when a visitor asks in your chat
- **Reminds.** In long chats, it lights up again every two hours

The "are you real?" check runs on the visitor's own device. Nothing is stored or sent. By itself, it only looks at text boxes near the notice, never at password, email or phone boxes. A floating notice doesn't know where your chat is, so name the text box: `watch: "#chat-input"`. It knows common ways to ask in 35 languages, not every one, so your AI should answer the question honestly too.

## Three extras, your choice

**A person takes over.** The line changes to "You're chatting with a person."

```js
const notice = showAiNotice({ target: "#my-chat" });
notice.setPerson(true);   // and false when the AI is back
```

In React: `<AiNotice inline person={agentJoined} />`

**It can speak.** A small speaker button reads the line aloud. It never speaks by itself.

```js
showAiNotice({ target: "#my-chat", voice: true });
```

**"Talk to a person."** A button that runs your own function. It sits on the same line where there is room, and just below where there isn't. Only use it if a person can really answer.

```js
showAiNotice({ target: "#my-chat", onAskPerson: () => callMyTeam() });
```

## Options

| Option | Default | What it does |
|---|---|---|
| `lang` | the page's language | Forces one language, such as `"de"` |
| `look` | `"auto"` | Matches a light or dark page by itself. Or force `"light"` or `"dark"` |
| `color` | none | Your brand colour, such as `"#c2410c"`. The words turn black or white, whichever is easier to read |
| `size` | `"normal"` | Or `"small"` or `"large"`. There is nothing smaller than small, so it stays easy to read |
| `font` | a clean system font | `"page"` uses your website's own font. Or name one that your page already has, such as `"Georgia"`. Pick one that is easy to read |
| `position` | `"bottom-left"` | Or `"bottom-right"` |
| `bottom` | `16` | Pixels from the bottom, to sit above a chat button |
| `target` | none | An element or selector to put the notice inside. In React, use `inline` |
| `person` | `false` | Starts with "You're chatting with a person." |
| `watch` | `"auto"` | Notices "are you real?" in the chat it sits inside. Or name your chat's text box. `false` turns it off |
| `voice` | `false` | Shows the speaker button |
| `onAskPerson` | none | Shows the "Talk to a person" button and runs your function |
| `remindEvery` | `120` | Minutes between reminders. `0` turns them off |
| `review` | `false` | Adds "A person can review any decision." Only use it if that is true |

The notice stays on one line, in every language, down to a space 300 pixels wide. If it needs room, the words get a little smaller, never below 11 pixels, and then the Oversia name gives way to the logo. The whole line links to Oversia, which is how we can offer it for free. Please keep it. The link opens in a new tab, tells search engines it is a credit, and does not tell us which page the visitor came from.

`showAiNotice()` returns `setPerson()`, `remind()`, `speak()` and `remove()`.

When a visitor closes the floating notice, a small AI badge stays, so the information is still there. That choice is kept in `sessionStorage` until the tab closes.

**Languages:** all 24 official EU languages, plus Arabic, Brazilian Portuguese, Chinese (simplified and traditional), Hindi, Indonesian, Japanese, Korean, Norwegian, Thai, Turkish, Ukrainian and Vietnamese. See a wording that could be better? [Tell us](https://github.com/sentinel-governance/ai-notice/issues).

## The rules, in short

| Rule | What the notice does |
|---|---|
| **EU AI Act, Article 50.** Tell people at the latest when the chat starts, clearly, and separately from other text | Shows one clear line in its own box. Put it inside your chat window |
| **[EU guidelines](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:C_202606005).** One clear notice is likely to be enough in most cases. Riskier chats, such as health, money or children, are likely to need reminders | Reminds every two hours. For riskier chats, choose a shorter time with `remindEvery` |
| **Utah.** Say it at the start and throughout | Stays. Closing it leaves a small AI badge |
| **New York, AI companions.** Say it at the start and at least every three hours | Reminds every two hours |

### What's coming, and what to add

For most website chats, the standard notice is all you add. Ordinary customer service chats are mostly left out of the new US state laws. These cases need more:

| From | Who | What to add |
|---|---|---|
| **Now** | EU: your AI makes pictures, sound, video or text | The AI tool must mark them as AI-made, in a way computers can read. Ask the maker of your AI |
| **1 January 2027** | [California AB 1609](https://media.orrick.com/Media%20Library/public/files/ailawcenter/2026/09/20250ab1609_91.pdf): customer service chatbots of companies with more than $500 million in yearly sales | A way to reach a person: `onAskPerson`, or `ask-person` in HTML. In business hours, connect them within 15 minutes or offer a set time within one business day |
| **1 January 2027** | AI friends and companions in [Washington](https://lawfilesext.leg.wa.gov/biennium/2025-26/Htm/Bills/Session%20Laws/House/2225-S.SL.htm), [Oregon](https://olis.oregonlegislature.gov/liz/2026R1/Downloads/MeasureDocument/SB1546/Enrolled), [Colorado](https://leg.colorado.gov/bills/HB26-1263), [Connecticut](https://www.cga.ct.gov/2026/ACT/PA/PDF/2026PA-00015-R00SB-00005-PA.PDF) and [Rhode Island](https://webserver.rilegislature.gov/BillText26/SenateText26/S2195A.htm). In Colorado, general chat too | Reminders every three hours are already on. For under-18s, use `remindEvery: 60`. You also need a plan for users who mention self-harm |
| **1 January 2027** | [New York](https://www.nysenate.gov/legislation/bills/2025/S9051): AI chats that under-18s could use. Chats that can only do customer service are left out | A notice is not enough. Some features, such as acting like a friend or remembering personal details, need an age check first |
| **1 July 2027** | General and companion chat in Georgia, Idaho, [Iowa](https://www.legis.iowa.gov/docs/publications/LGE/91/attachments/SF2417.html) and Nebraska | The same settings |
| **1 July 2027** | [California SB 1119](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1119): AI companions that children use | A notice is not enough. You need a written risk check and child safety settings |
| **2 December 2027** | [EU](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202601744): high-risk AI, such as AI that helps decide on hiring or credit | A notice is not enough. A person must be able to check and stop the AI |

**Hear about updates:** on GitHub, choose **Watch**, then **Custom**, then **Releases**. The copy-and-paste code stays on the version you chose, so change the number in it to update.

Checked on 29 December 2026 and simplified. Rules differ by country and change, so check the ones that apply to you.

## Good to know

- The legal duty sits with whoever provides the chatbot, and a notice alone does not cover every duty.
- Want a free check of your site and a dated record? [oversia.ai/ai-notice](https://oversia.ai/ai-notice)
- Does your AI also refund, book or decide? [Oversia Business](https://oversia.ai/business) makes risky actions wait for a person's yes, and keeps the record. Free for a year for the first 100 firms, no card. Then €19 a month if you choose it, or it stops. To build it into a product you sell, [ask us for a licence](mailto:licensing@sentinelgovernance.org).

## Licence

[MIT](LICENSE), for the code in this repository. It does not cover the Oversia name and logo, or the Oversia approval service, which has its own terms and prices. You may show the Oversia link as it ships.

Made by Sentinel Governance Ltd.
