"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { answers, IDLE_BODY } from "../lib/knowledge";
import { matchIntent } from "../lib/match";
import { clack, ding } from "../lib/sound";
import { useReducedMotion } from "../lib/useReducedMotion";
import Chassis from "./Chassis";
import Platen from "./Platen";

type Block = {
  id: string;
  kind: "idle" | "query" | "answer" | "error";
  text: string;
  visibleLength: number;
};

type CallbackStep = "name" | "phone" | "regarding";
type CallbackState = {
  step: CallbackStep;
  name?: string;
  phone?: string;
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const STEP_PLACEHOLDER: Record<CallbackStep, string> = {
  name: "your name…",
  phone: "your phone…",
  regarding: "what's it about?…",
};

export default function Typewriter() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [input, setInput] = useState("");
  const [pressed, setPressed] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [callback, setCallback] = useState<CallbackState | null>(null);

  const reduced = useReducedMotion();
  const soundRef = useRef(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // 1. ADD THIS REF to prevent double boot in Strict Mode
  const isBooted = useRef(false);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    const el = viewportRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [blocks]);

  const speak = useCallback((ch: string) => {
    const k = ch.toLowerCase();
    if (!/[a-z0-9 .,?'\-]/.test(k)) return;
    setPressed(k === " " ? "space" : k);
    if (soundRef.current) clack();
    setTimeout(() => setPressed(null), 55);
  }, []);

  const printBlock = useCallback(
    (kind: Block["kind"], text: string): Promise<void> =>
      new Promise((resolve) => {
        if (reduced) {
          setBlocks((p) => [...p, { id: uid(), kind, text, visibleLength: text.length }]);
          resolve();
          return;
        }

        const id = uid();
        setBlocks((p) => [...p, { id, kind, text, visibleLength: 0 }]);

        let i = 0;
        const tick = () => {
          if (i >= text.length) {
            resolve();
            return;
          }
          const ch = text[i++];
          setBlocks((p) => p.map((b) => (b.id === id ? { ...b, visibleLength: i } : b)));
          speak(ch);

          const delay =
            ch === "\n" ? 380 : /[.,?!]/.test(ch) ? 160 : 40 + Math.random() * 30 - 15;
          setTimeout(tick, delay);
        };
        setTimeout(tick, 100);
      }),
    [reduced, speak]
  );

  const handleCallbackStep = useCallback(
    async (raw: string): Promise<void> => {
      if (!callback) return;
      const value = raw.trim();

      if (callback.step === "name") {
        if (value.length < 2) {
          await printBlock("query", `> ${value}`);
          await printBlock("error", "name? (min 2 chars)");
          return;
        }
        await printBlock("query", `> ${value}`);
        setCallback({ ...callback, step: "phone", name: value });
        await printBlock("answer", "phone?");
        return;
      }

      if (callback.step === "phone") {
        const digits = value.replace(/\D/g, "");
        if (digits.length < 10 || digits.length > 13) {
          await printBlock("query", `> ${value}`);
          await printBlock("error", "phone? (10–13 digits)");
          return;
        }
        await printBlock("query", `> ${value}`);
        setCallback({ ...callback, step: "regarding", phone: value });
        await printBlock("answer", "regarding?");
        return;
      }

      // regarding
      if (value.length < 3) {
        await printBlock("query", `> ${value}`);
        await printBlock("error", "regarding? (min 3 chars)");
        return;
      }
      await printBlock("query", `> ${value}`);

      const payload = {
        name: callback.name!,
        phone: callback.phone!,
        regarding: value,
      };
      setCallback(null);

      try {
        await fetch("/api/callback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        await printBlock(
          "answer",
          `noted.\nwe'll call you back.\n\n→ contact · products`
        );
      } catch {
        await printBlock(
          "error",
          "couldn't send.\nemail info@zylohub.com"
        );
      }
    },
    [callback, printBlock]
  );

  const submit = useCallback(
    async (raw: string) => {
      if (busy) return;
      const q = raw.trim();
      if (!q) return;

      setBusy(true);
      setInput("");

      try {
        if (callback) {
          await handleCallbackStep(q);
          return;
        }

        const intent = matchIntent(q);

        if (soundRef.current) ding();
        await printBlock("query", `> ${q}`);

        // if (intent === "callback") {
        //   await sleep(260);
        //   await printBlock("answer", answers.callback);
        //   setCallback({ step: "name" });
        //   return;
        // }

        await sleep(320);
        await printBlock("answer", answers[intent]);
      } finally {
        setBusy(false);
        inputRef.current?.focus();
      }
    },
    [busy, callback, handleCallbackStep, printBlock]
  );

  // 2. UPDATE THIS useEffect to use the isBooted guard
  useEffect(() => {
    if (isBooted.current) return;
    isBooted.current = true;
    printBlock("idle", IDLE_BODY);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const placeholder = callback
    ? STEP_PLACEHOLDER[callback.step]
    : busy
    ? "printing…"
    : "type here…";

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl">
        {/* paper */}
        <div ref={viewportRef} className="paper-viewport grain">
          <div className="paper-content">
            {blocks.map((b) => (
              <BlockView key={b.id} block={b} onSubmit={submit} />
            ))}
          </div>
        </div>

        {/* platen + chassis */}
        <Platen printing={busy} />
        <Chassis pressed={pressed} />

        {/* input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
          className="mt-6 flex items-center gap-3 border border-[var(--line)] bg-[var(--carbon)] px-4 py-3"
        >
          <span className="font-mono text-[var(--cobalt)]">›</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            aria-label={callback ? `callback: ${callback.step}` : "ask zylohub"}
            disabled={busy}
            className="w-full bg-transparent font-mono text-sm text-[var(--ivory)] placeholder:text-[var(--text-muted)] focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={busy}
            className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] transition hover:text-[var(--cobalt)] disabled:opacity-40"
          >
            return
          </button>
        </form>

        {/* hint + sound */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {callback
              ? `callback · ${callback.step}`
              : busy
              ? "printing"
              : "type /help for commands"}
          </span>
          <button
            onClick={() => setSoundOn((s) => !s)}
            className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] transition hover:text-[var(--ivory)] focus:outline-none focus-visible:text-[var(--cobalt)]"
          >
            sound: {soundOn ? "on" : "off"}
          </button>
        </div>
      </div>
    </div>
  );
}

function BlockView({
  block,
  onSubmit,
}: {
  block: Block;
  onSubmit: (cmd: string) => void;
}) {
  const visible = block.text.slice(0, block.visibleLength);
  const complete = block.visibleLength === block.text.length;
  const lines = visible.split("\n");

  // 3. HARDCODE TEXT COLORS to prevent CSS variable dropout
// inside BlockView
const cls =
block.kind === "query"
  ? "text-[#a7a9ae] italic" // Was #5a5a5a (too dark)
  : block.kind === "error"
  ? "text-[#e0736a]"        // Was #a3423a (too dark)
  : "text-[#f4f1ea]";       // Was #1a1a1a (invisible on black)

  return (
    <div className={`block ${cls}`}>
      {lines.map((line, i) => {
        if (complete && line.startsWith("→ ")) {
          return (
            <div key={i} className="text-[#a7a9ae]">
              →{" "}
              {line
                .slice(2)
                .split(" · ")
                .map((c, j) => (
                  <span key={j}>
                    {j > 0 && " · "}
                    <button onClick={() => onSubmit(c)} className="cmd-link">
                      {c}
                    </button>
                  </span>
                ))}
            </div>
          );
        }
        if (complete && line.startsWith("try: ")) {
          return (
            <div key={i} className="text-[#a7a9ae]">
              try:{" "}
              {line
                .slice(5)
                .split(" · ")
                .map((c, j) => (
                  <span key={j}>
                    {j > 0 && " · "}
                    <button onClick={() => onSubmit(c)} className="cmd-link">
                      {c}
                    </button>
                  </span>
                ))}
            </div>
          );
        }
        return <div key={i}>{line || "\u00A0"}</div>;
      })}
      {block.kind !== "query" && !complete && <span className="paper-caret" />}
    </div>
  );
}