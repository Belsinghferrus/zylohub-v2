"use client";

import { useState } from "react";

export default function StaticPanel() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* crawlable + screen-reader source of truth */}
      <div className="sr-only">
        <h1>zylohub — we bring idea to life.</h1>

        <h2>products</h2>
        <p>zylohub app: a matching platform, live today.</p>
        <p>insta growth labs: in-house growth experiments.</p>
        <p>local ai assistant: on-device models, no cloud required.</p>

        <h2>services</h2>
        <h3>software</h3>
        <p>premium website development.</p>
        <p>ecommerce applications.</p>
        <p>saas development.</p>
        <h3>ai</h3>
        <p>ai powered apps, ai agents, ai automations, ai training.</p>
        <h3>consultation</h3>
        <p>brand positioning.</p>

        <h2>ark11 — our ai division</h2>
        <p>lead gen engine: autonomous pipeline generation.</p>
        <p>local ai assistant: on-device models, no cloud required.</p>

        <h2>contact</h2>
        <p>email: info@zylohub.com</p>
        <p>phone: +91 9003552916</p>
        <p>book: zylohub.com/call</p>
        <p>request a call back: name, phone, regarding.</p>
      </div>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="fixed bottom-5 left-5 z-20 text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] transition hover:text-[var(--ivory)] focus:outline-none focus-visible:text-[var(--cobalt)]"
      >
        {open ? "close" : "prefer not to type?"}
      </button>

      {open && (
        <div className="fixed inset-0 z-10 flex items-end justify-start bg-black/60 p-4 backdrop-blur-sm md:p-8">
          <div className="sheet grain max-h-[80vh] w-full max-w-md overflow-auto px-7 py-8">
            <pre className="whitespace-pre-wrap font-mono text-sm leading-[1.8] text-[var(--ink)]">
{`zylohub — we bring idea to life.

products
zylohub app: a matching platform, live today.
insta growth labs: in-house growth experiments.
local ai assistant: on-device models, no cloud required.

services
software: premium websites, ecommerce, saas.
ai: apps, agents, automations, training.
consultation: brand positioning.

ark11 — our ai division
lead gen engine: autonomous pipeline generation.
local ai assistant: on-device models, no cloud required.

contact
info@zylohub.com
+91 9003552916
zylohub.com/call`}
            </pre>
          </div>
        </div>
      )}
    </>
  );
}