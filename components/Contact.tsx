"use client";
import { useState } from "react";

import { contact } from "@/data";

const { info, enquiryForm: form } = contact;

export default function Contact() {
  const [sent, setSent] = useState(false);
  const input = "w-full rounded-lg border border-kraft-400/20 bg-forest-950/60 px-4 py-3 text-kraft-50 placeholder:text-kraft-100/40 outline-none transition focus:border-kraft-400 focus:ring-2 focus:ring-kraft-400/30";

  return (
    <section id="contact" className="bg-forest-800 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-5 lg:px-10">
        <div className="reveal from-left lg:col-span-2">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-kraft-400">{contact.eyebrow}</p>
          <h2 className="font-serif text-4xl font-semibold text-white sm:text-5xl">{contact.titlePrefix} <span className="text-kraft-400">{contact.titleHighlight}</span></h2>
          
          <ul className="mt-10 space-y-6">
            {info.map((i) => (
              <li key={i.id} className="border-l-2 border-kraft-400 pl-5">
                <div className="text-sm uppercase tracking-widest text-kraft-300">{i.label}</div>
                {i.href ? (
                  <a href={i.href} className="mt-1 block text-lg text-white transition-colors hover:text-kraft-400">{i.value}</a>
                ) : (
                  <div className="mt-1 text-lg text-white">{i.value}</div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setSent(true); (e.target as HTMLFormElement).reset(); }} className="reveal from-right rounded-3xl border border-kraft-400/15 bg-forest-900 p-8 shadow-2xl shadow-black/20 lg:col-span-3 sm:p-10">
          <div className="grid gap-5 sm:grid-cols-2">
            <input required name="name" placeholder={form.namePlaceholder} className={input} />
            <input required type="email" name="email" placeholder={form.emailPlaceholder} className={input} />
            <input name="phone" placeholder={form.phonePlaceholder} className={input} />
            <select name="product" className={input} defaultValue="">
              <option value="" disabled>{form.productPlaceholder}</option>
              {form.productOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
            <textarea required name="message" rows={5} placeholder={form.messagePlaceholder} className={`${input} sm:col-span-2`} />
          </div>
          <button className="mt-6 w-full rounded-lg bg-kraft-400 py-4 text-lg font-medium text-forest-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-kraft-300 hover:shadow-lg">{form.submitLabel}</button>
          {sent && <p className="mt-4 text-center text-kraft-300 animate-fade-up">{form.successMessage}</p>}
        </form>
      </div>
    </section>
  );
}
