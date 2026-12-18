// Gọi Claude trực tiếp từ trình duyệt bằng API key của chính người dùng.
// Key chỉ nằm trong bộ nhớ của trình duyệt này và chỉ được gửi tới api.anthropic.com.
import Anthropic from "./vendor/anthropic.js";

const FALLBACK_OK = new Set(["claude-opus-5-5", "claude-sonnet-5-5"]);

function toMessages(input) {
  if (typeof input === "string") return [{ role: "user", content: input }];
  return input;
}

function parseJSON(text) {
  const t = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  try { return JSON.parse(t); } catch (e) {}
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a >= 0 && b > a) return JSON.parse(t.slice(a, b + 1));
  throw { code: "bad_output" };
}

// opts: { key, model, effort }
export async function json(input, opts) {
  const client = new Anthropic({ apiKey: opts.key, dangerouslyAllowBrowser: true, maxRetries: 2 });
  const req = {
    model: opts.model,
    max_tokens: 8000,
    system: "You are part of an English-learning app for a Vietnamese learner. Always reply with a single valid JSON object and nothing else.",
    messages: toMessages(input),
    output_config: { effort: opts.effort || "low" }
  };
  if (FALLBACK_OK.has(opts.model)) { req.betas = ["server-side-fallback-2026-07-01"]; req.fallbacks = "default"; }
  let res;
  try {
    res = await client.beta.messages.create(req);
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) throw { code: "bad_key" };
    if (e instanceof Anthropic.RateLimitError) throw { code: "rate_limited" };
    if (e instanceof Anthropic.NotFoundError) throw { code: "bad_model" };
    if (e instanceof Anthropic.BadRequestError) throw { code: "bad_request", message: e.message };
    if (e instanceof Anthropic.APIConnectionError) throw { code: "network" };
    if (e instanceof Anthropic.APIError) throw { code: "api", message: e.message };
    throw { code: "unknown", message: String(e) };
  }
  if (res.stop_reason === "refusal") throw { code: "refusal" };
  const text = res.content.filter(b => b.type === "text").map(b => b.text).join("");
  return parseJSON(text);
}
