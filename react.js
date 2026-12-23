"use client";
import { createElement, useEffect, useRef } from "react";
import { showAiNotice } from "./index.js";

/** <AiNotice /> floats in the corner. <AiNotice inline /> sits where you put it, for example inside your chat window. */
export function AiNotice({ inline = false, person = false, lang, position, bottom, review, look, color, size, font, watch, voice, remindEvery, onAskPerson }) {
  const place = useRef(null);
  const notice = useRef(null);
  const now = useRef(person);
  now.current = person;
  const ask = useRef(onAskPerson);
  ask.current = onAskPerson;
  const canAsk = !!onAskPerson;
  useEffect(() => {
    const target = inline ? place.current : undefined;
    notice.current = showAiNotice({ person: now.current, lang, position, bottom, review, look, color, size, font, watch, voice, remindEvery, target, onAskPerson: canAsk ? () => ask.current() : undefined });
    return () => notice.current.remove();
  }, [inline, lang, position, bottom, review, look, color, size, font, watch, voice, remindEvery, canAsk]);
  useEffect(() => notice.current.setPerson(person), [person]);
  return inline ? createElement("div", { ref: place }) : null;
}
