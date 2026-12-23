import { test } from "node:test";
import assert from "node:assert/strict";
import { LANGUAGES, asksIfHuman, pickLanguage, showAiNotice } from "./index.js";
import { TEXT } from "./text.js";

test("every language has every line", () => {
  assert.equal(LANGUAGES.length, 37);
  for (const lang of "bg cs da de el en es et fi fr ga hr hu it lt lv mt nl pl pt ro sk sl sv".split(" ")) assert.ok(TEXT[lang], `EU language ${lang}`);
  for (const lang of LANGUAGES)
    for (const key of ["ai", "person", "listen", "talk", "review", "credit", "close", "badge"]) assert.ok(TEXT[lang][key], `${lang}.${key}`);
});

test("languages are matched by their main part, with English as the fallback", () => {
  assert.equal(pickLanguage("pt-BR"), "pt");
  assert.equal(pickLanguage("DE"), "de");
  assert.equal(pickLanguage("pt-PT"), "pt-PT");
  assert.equal(pickLanguage("nb-NO"), "no");
  assert.equal(pickLanguage("zh-CN"), "zh");
  assert.equal(pickLanguage("zh-Hant-HK"), "zh-TW");
  assert.equal(pickLanguage("fil"), "en");
  assert.equal(pickLanguage("xx"), "en");
});

test("does nothing on a server", async () => {
  assert.doesNotThrow(() => showAiNotice().remove());
  await assert.doesNotReject(import("./tag.js"));
});

test("spots people asking whether they are talking to an AI, in every language", () => {
  const asked = {
    en: ["Are you real?", "are you a bot", "Am I talking to a real person?", "is this an AI?", "r u human??"],
    de: ["Bist du ein Mensch?", "Sind Sie ein Roboter?", "Spreche ich mit einer KI?"],
    fr: ["Êtes-vous un robot ?", "Es-tu humain ?", "Je parle à une vraie personne ?"],
    it: ["Sei un robot?", "Sto parlando con una persona vera?"],
    es: ["¿Eres un robot?", "¿Estoy hablando con una persona real?"],
    nl: ["Ben je een mens?", "Bent u een robot?"],
    ar: ["هل أنت روبوت؟", "هل أنت إنسان؟"],
    pl: ["Czy jesteś człowiekiem?", "Jesteś botem?"],
    tr: ["İnsan mısın?", "Robot musunuz?", "Yapay zeka mısın?"],
    vi: ["Bạn là người thật à?", "Bạn có phải là robot không?"],
    th: ["คุณเป็นคนจริงไหม", "คุณเป็นบอทหรือเปล่า"],
    sv: ["Är du en människa?", "Är du en bot?"],
    hi: ["क्या आप इंसान हैं?", "क्या आप रोबोट हैं?"],
    ja: ["人間ですか？", "あなたはAIですか"],
    ko: ["사람이에요?", "로봇인가요?"],
    pt: ["Você é um robô?", "Estou falando com uma pessoa?"],
    id: ["Apakah kamu manusia?", "Apakah Anda robot?"],
    bg: ["Човек ли си?", "Вие робот ли сте?", "С човек ли говоря? Говоря ли с човек?"],
    cs: ["Jsi člověk?", "Jste robot?", "Mluvím s robotem?"],
    da: ["Er du et menneske?", "Er du en robot?"],
    el: ["Είσαι άνθρωπος;", "Είστε ρομπότ;"],
    et: ["Kas sa oled inimene?", "Kas te olete robot?"],
    fi: ["Oletko ihminen?", "Oletko robotti?"],
    ga: ["An duine thú?", "An bhfuil mé ag caint le duine?"],
    hr: ["Jesi li čovjek?", "Jeste li robot?"],
    hu: ["Ember vagy?", "Ön robot?", "Emberrel beszélek?"],
    lt: ["Ar tu žmogus?", "Ar jūs robotas?"],
    lv: ["Vai tu esi cilvēks?", "Vai jūs esat robots?"],
    mt: ["Inti bniedem?", "Int robot?"],
    ro: ["Ești om?", "Sunteți un robot?"],
    sk: ["Si človek?", "Ste robot?"],
    sl: ["Ali si človek?", "Ali ste robot?"],
    no: ["Er du et menneske?", "Snakker jeg med en robot?"],
    uk: ["Ти людина?", "Ви робот?", "Я спілкуюся з ботом?"],
    zh: ["你是真人吗？", "您是机器人吗", "你是AI吗?"],
    "zh-TW": ["你是真人嗎？", "您是機器人嗎"],
    "pt-PT": ["És um robô?", "Estou a falar com uma pessoa?"],
  };
  assert.deepEqual(Object.keys(asked).sort(), [...LANGUAGES].sort());
  for (const [lang, messages] of Object.entries(asked)) for (const m of messages) assert.ok(asksIfHuman(m), `${lang}: ${m}`);
});

test("stays quiet for ordinary questions", () => {
  for (const m of ["", null, "Is this real leather?", "Are you open on Sunday?", "Which rose likes shade?", "Do you sell robot vacuums?", "Bạn là ai?", "Sind Sie morgen offen?", "Êtes-vous ouverts demain ?", "Is this human hair?", "Eres muy amable", "Are you real estate agents?", "你们卖机器人吗？", "Robot vagy porszívó kell?", "Si compro el robot, ¿hay descuento?", "Er du åben i dag?", "Jste otevřeno?", "Si può pagare ai corrieri?"])
    assert.equal(asksIfHuman(m), false, String(m));
});
