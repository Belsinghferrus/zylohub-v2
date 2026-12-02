export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Options = {
  reduced?: boolean;
  charDelay?: number;
  jitter?: number;
  punctPause?: number;
  newlinePause?: number;
  onChar?: (ch: string) => void;
};

export async function printText(
  text: string,
  onUpdate: (partial: string) => void,
  isCancelled: () => boolean,
  opts: Options = {}
) {
  const {
    reduced = false,
    charDelay = 40,
    jitter = 15,
    punctPause = 120,
    newlinePause = 400,
    onChar,
  } = opts;

  if (reduced) {
    onUpdate(text);
    return;
  }

  let out = "";
  for (const ch of text) {
    if (isCancelled()) return;

    if (ch === "\n") {
      out += ch;
      onUpdate(out);
      await sleep(newlinePause);
      continue;
    }

    out += ch;
    onUpdate(out);
    onChar?.(ch);

    const d = charDelay + (Math.random() * 2 - 1) * jitter;
    await sleep(/[.,?!]/.test(ch) ? d + punctPause : d);
  }
}