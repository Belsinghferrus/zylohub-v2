import { orderedIntents, type Intent } from "./knowledge";

function hasWord(haystack: string, needle: string): boolean {
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|\\W)${escaped}(\\W|$)`, "i").test(haystack);
}

function lev(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[m][n];
}

export function matchIntent(raw: string): Intent {
  const q = raw.trim().toLowerCase();
  if (!q) return "empty";
  if (/^(hi|hey|hello|yo|sup|hola)\b/.test(q)) return "greeting";
  if (/^(thanks|thank you|ty|thx)\b/.test(q)) return "thanks";

  for (const { intent, keywords } of orderedIntents) {
    for (const kw of keywords) {
      if (q === kw || hasWord(q, kw)) return intent;
    }
  }

  let fuzzy: { intent: Intent; d: number } | null = null;
  for (const { intent, keywords } of orderedIntents) {
    for (const kw of keywords) {
      const d = lev(q, kw);
      if (d <= 2 && (!fuzzy || d < fuzzy.d)) fuzzy = { intent, d };
    }
  }
  return fuzzy?.intent ?? "fallback";
}