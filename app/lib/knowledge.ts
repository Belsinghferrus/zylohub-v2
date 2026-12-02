export type Intent =
  | "help"
  | "services"
  | "software"
  | "ai"
  | "consultation"
  | "products"
  | "zylohub-app"
  | "insta"
  | "local"
  | "ark11"
  | "contact"
  | "about"
  | "idea"
  | "greeting"
  | "thanks"
  | "empty"
  | "fallback";

export const IDLE_BODY = `zylohub
we bring idea to life.

ask me anything.`;

// first match wins — specific → generic → utility
export const orderedIntents: { intent: Intent; keywords: string[] }[] = [
  { intent: "local",      keywords: ["local ai", "local ai assistant", "on-device", "on device", "offline ai", "offline", "local"] },
  { intent: "insta",      keywords: ["insta growth labs", "insta", "instagram", "growth labs"] },
  { intent: "zylohub-app",keywords: ["zylohub app", "zylohub product", "matching platform", "matching"] },
  { intent: "ark11",      keywords: ["ark11", "ark 11", "lead gen", "lead generation", "pipeline"] },
  { intent: "software",   keywords: ["software", "services software", "website", "web development", "ecommerce", "e-commerce", "saas"] },
  { intent: "ai",         keywords: ["ai services", "ai powered apps", "ai apps", "ai agents", "ai automations", "ai training", "artificial intelligence", "agents", "automations", "machine learning", "ai"] },
  { intent: "consultation",keywords: ["consultation", "consult", "brand positioning", "branding", "brand", "positioning"] },
  { intent: "services",   keywords: ["services", "service", "capabilities", "what do you do"] },
  { intent: "products",   keywords: ["products", "product", "what do you build", "portfolio"] },
  { intent: "contact",    keywords: ["contact", "email", "phone", "call", "reach", "talk", "hire", "book"] },
  { intent: "about",      keywords: ["about", "who", "company", "team"] },
  { intent: "idea",       keywords: ["idea", "start", "project", "quote", "pricing", "price", "cost", "budget"] },
  { intent: "help",       keywords: ["help", "commands", "menu", "/help", "/commands", "?"] },
];

export const answers: Record<Intent, string> = {
  help: `commands

products        what we build
services        what we do
  software      websites · ecommerce · saas
  ai            apps · agents · automations · training
  consultation  brand positioning
ark11           our ai division
contact         reach us
about           who we are
idea            start a project

→ services · products`,

  services: `services

software      premium websites · ecommerce · saas
ai            apps · agents · automations · training
consultation  brand positioning

→ software · ai · consultation`,

  software: `software

premium website development
ecommerce applications
saas development

production-grade. shipped weekly.

→ ai · consultation`,

  ai: `ai

ai powered apps
ai agents
ai automations
ai training

delivered through ark11.

→ ark11 · software`,

  consultation: `consultation

brand positioning.

one week. one deck. one direction.

→ contact`,

  products: `products

zylohub              matching platform. live.
insta growth labs    growth experiments. in-house.
local ai assistant   on-device. no cloud.

→ zylohub · insta · local`,

  "zylohub-app": `zylohub

matching platform. live.
5% fee. verified workers. local.

→ local · insta`,

  insta: `insta growth labs

growth experiments. in-house.
content · ads · organic.

→ zylohub · local`,

  local: `local ai assistant

on-device models. no cloud.
privacy. latency. offline.

built by ark11.

→ ark11 · contact`,

  ark11: `ark11
our ai division.

lead gen engine      autonomous pipeline
local ai assistant   on-device. no cloud.

→ local · ai`,

  contact: `contact

email    hello@zylohub.com
phone    +91 90035 52916
book     zylohub.com/call

→ idea`,

  about: `about

we build products. we ship software. we deploy ai.
idea to life. that's the whole thing.

→ services · products`,

  idea: `tell us what you're building.
we'll tell you if we can build it.

→ contact`,

  greeting: `hello.

ask me anything.

→ help`,

  thanks: `noted.

→ contact`,

  empty: `waiting.

→ help`,

  fallback: `not in the index.

try: products · services · ark11 · contact`,
};