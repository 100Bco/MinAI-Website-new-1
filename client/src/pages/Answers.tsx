import React from "react";
import { Link } from "wouter";
import { answers, ANSWER_CATEGORIES } from "@/lib/answers";

const prose =
  "max-w-3xl mx-auto text-slate-700 leading-relaxed [&_a]:text-blue-700 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2";

/** Text-only index of every answer, grouped by topic. */
export default function Answers() {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <article className={prose}>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-4">
          MinAI Answers
        </h1>
        <p className="text-lg mb-10">
          Short, direct answers to the questions business owners ask about MinAI: what it does, how setup works,
          pricing, contracts and which industries it fits. New answers are added regularly.
        </p>
        {ANSWER_CATEGORIES.map((category) => {
          const items = answers.filter((a) => a.category === category);
          if (!items.length) return null;
          return (
            <section key={category} className="mb-10">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-4">{category}</h2>
              <ul className="space-y-4">
                {items.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/answers/${a.slug}`}>{a.question}</Link>
                    <p className="text-sm text-slate-600 mt-1">{a.answer}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </article>
    </div>
  );
}
