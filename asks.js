// Spots "are you real?" and similar questions. It covers common ways to ask, not every one.

/** A start such as "are you", then within a few words a subject such as "robot". Whole words only. */
const ask = (starts, subjects) =>
  new RegExp(`(?<!\\p{L})(${starts})(?!\\p{L}).{0,20}?(?<!\\p{L})(${subjects})(?!\\p{L})`, "u");

const QUESTIONS = [
  // English
  ask("are you|r u|am i (talking|chatting|speaking) (to|with)|is this", "a person|real person|a human|real human|robot|bot|chatbot|an? ai"),
  /(?<!\p{L})(are you|r u) (really |actually |even )?(real|human|ai)\s*[?!.]*$/u,
  // German
  ask("bist du|sind sie|spreche ich mit|chatte ich mit|schreibe ich mit", "mensch|menschen|echte person|echten person|roboter|bot|ki|echt"),
  // French
  ask("êtes[- ]vous|es[- ]tu|tu es|vous êtes|je parle (à|avec)|je discute avec", "humain|humaine|vraie personne|robot|bot|une ia"),
  // Italian
  ask("sei|lei è|parlo con|sto parlando con|sto chattando con", "umano|umana|persona vera|persona reale|una persona|robot|bot|ia"),
  // Spanish
  ask("eres|es usted|hablo con|estoy hablando con|estoy chateando con", "humano|humana|una persona|persona real|robot|bot|ia"),
  // Portuguese
  ask("você é|voce é|voce e|és|falo com|estou a falar com|estou a conversar com|estou falando com|estou conversando com", "humano|humana|uma pessoa|pessoa real|pessoa de verdade|robô|robo|bot|ia"),
  // Dutch
  ask("ben je|ben jij|bent u|praat ik met|chat ik met|spreek ik met", "mens|echt persoon|echte persoon|robot|bot|ai"),
  // Swedish
  ask("är du|pratar jag med|chattar jag med", "människa|riktig person|robot|bot|ai"),
  // Polish
  ask("jesteś|czy rozmawiam z|rozmawiam z", "człowiekiem|prawdziwą osobą|robotem|botem|ai"),
  // Indonesian
  ask("apakah kamu|apakah anda|kamu|anda|saya bicara dengan", "manusia|robot|bot|orang asli|orang sungguhan"),
  // Vietnamese ("bạn là ai" means "who are you", so "ai" is left out)
  ask("bạn là|bạn có phải|tôi đang nói chuyện với", "người thật|con người|robot|bot|trí tuệ nhân tạo"),
  // Turkish
  /(insan|robot|bot|yapay zek[aâ]|gerçek) ?(mısın|misin|musun)(ız|iz|uz)?/u,
  // Arabic
  /(أنت|انت|أتحدث مع|اتحدث مع).{0,15}(إنسان|انسان|روبوت|بوت|شخص حقيقي|ذكاء اصطناعي|بشر)/u,
  // Hindi
  /(आप|तुम).{0,15}(इंसान|रोबोट|बॉट|असली|ai|एआई)/u,
  // Japanese ("ai?" alone is left out: it ends ordinary questions in other languages)
  /(人間|ロボット|ボット|本物の人)(です|なの|なん)?か?[?？]|(人間|ロボット|ボット|本物の人|ai)(です|なの|なん)か/u,
  // Korean
  /(사람|로봇|봇|인공지능|ai) ?(이에요|인가요|입니까|이세요|이신가요|이야|맞나요|맞아요)/u,
  // Thai
  /คุณ.{0,10}(คนจริง|เป็นคน|หุ่นยนต์|บอท|มนุษย์)/u,
  // Danish and Norwegian
  ask("er du|taler jeg med|snakker jeg med|chatter jeg med|skriver jeg med", "menneske|rigtig person|ekte person|robot|bot|ai|ki"),
  // Finnish
  ask("oletko|oletteko|puhunko|keskustelenko|juttelenko", "ihminen|ihmisen|robotti|robotin|botti|botin|tekoäly|tekoälyn"),
  // Estonian
  ask("kas sa oled|kas te olete|oled sa|olete te|kas ma räägin", "inimene|inimesega|robot|robotiga|bot|botiga|tehisintellekt|tehisintellektiga"),
  // Latvian
  ask("vai tu esi|vai jūs esat|vai es runāju ar|vai runāju ar", "cilvēks|cilvēku|robots|robotu|bots|botu|mākslīgais intelekts|mākslīgo intelektu"),
  // Lithuanian
  ask("ar tu|ar jūs|ar kalbu su|ar aš kalbu su", "žmogus|žmogumi|robotas|robotu|botas|botu|dirbtinis intelektas|dirbtiniu intelektu"),
  // Czech
  ask("jsi|jste|mluvím s|píšu si s|chatuji s", "člověk|člověkem|robot|robotem|bot|botem|umělá inteligence"),
  // Slovak
  /(?<!\p{L})(si|ste) (skutočný |naozaj )?(človek|robot|bot|ai)(?!\p{L})/u,
  ask("hovorím s|píšem si s|chatujem s", "človekom|robotom|botom|umelou inteligenciou"),
  // Slovenian
  ask("ali si|ali ste|govorim s|govorim z|klepetam s|klepetam z", "človek|človekom|robot|robotom|bot|botom|umetna inteligenca|umetno inteligenco"),
  // Croatian
  ask("jesi li|jeste li|razgovaram li s|pričam li s|razgovaram s", "čovjek|čovjekom|osoba|osobom|robot|robotom|bot|botom|umjetna inteligencija"),
  // Hungarian ("vagy" also means "or", so it has to end the question)
  /(?<!\p{L})(ember|robot|bot|mesterséges intelligencia) vagy\s*[?!.]*$/u,
  /(?<!\p{L})ön (egy )?(ember|robot|bot)(?!\p{L})|(emberrel|robottal|bottal) (beszélek|csevegek|chatelek)/u,
  // Romanian
  ask("ești|esti|sunteți|sunteti|vorbesc cu|discut cu", "om|persoană|persoana|robot|bot|uman|inteligență artificială"),
  // Maltese
  /(?<!\p{L})inti? (bniedem|persuna|robot|bot)(?!\p{L})/u,
  ask("qed nitkellem ma['’]|qed inkellem", "bniedem|persuna|robot|bot|magna"),
  // Irish
  /(?<!\p{L})an (duine|robot|róbat|bot)( fíor)? (thú|tú|sibh)|ag (caint|comhrá) le (duine|robot|róbat|bot|hintleacht)/u,
  // Greek
  ask("είσαι|είστε|μιλάω με|μιλώ με|συνομιλώ με", "άνθρωπος|άνθρωπο|ρομπότ|μποτ|bot|ai|τεχνητή νοημοσύνη"),
  // Bulgarian
  /(?<!\p{L})(човек|робот|бот|ии) ли (си|сте)|(говоря|чатя) (ли )?с (истински )?(човек|робот|бот|ии)(?!\p{L})/u,
  ask("ти ли си|вие ли сте|ти си|вие сте", "човек|робот|бот|изкуствен интелект"),
  // Ukrainian
  /(?<!\p{L})(ти|ви) (справжня |жива |справді |точно )?(людина|робот|бот|ші)\s*[?!.]*$/u,
  /(розмовляю|спілкуюся|говорю) (з|зі|із) (живою |справжньою )?(людиною|роботом|ботом|ші|штучним)/u,
  // Chinese
  /[你您妳](到底|真的)?(是不是|是)[一个個位]{0,2}(真的?)?(人|真人|机器人|機器人|人工智能|人工智慧|ai|人类|人類).{0,3}[吗嗎么?？]/u,
  /[跟和与與](真人|机器人|機器人|人工智能|人工智慧|ai).{0,4}(聊|说|說|对话|對話|交谈|交談).{0,6}[吗嗎?？]/u,
];

/** True when someone seems to be asking whether they are chatting with a person or an AI. */
export function asksIfHuman(message) {
  const text = String(message ?? "").normalize("NFC").toLowerCase().replace(/\u0307/g, "").replace(/\s+/g, " ").slice(-300);
  return QUESTIONS.some((question) => question.test(text));
}
