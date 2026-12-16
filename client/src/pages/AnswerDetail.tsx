import React from "react";
import { Link, useRoute } from "wouter";
import { answers, getAnswer } from "@/lib/answers";
import NotFound from "@/pages/not-found";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** One question, answered in the first paragraph. Text only, so it loads instantly and reads cleanly for AI. */
export default function AnswerDetail() {
  const [, params] = useRoute("/answers/:slug");
  const answer = params ? getAnswer(params.slug) : undefined;
  if (!answer) return <NotFound />;

  const related = answers.filter((a) => a.category === answer.category && a.slug !== answer.slug).slice(0, 4);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <article className="max-w-3xl mx-auto text-slate-700 leading-relaxed [&_a]:text-blue-700 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2">
        <p className="text-sm font-semibold text-slate-500 mb-3">
          <Link href="/answers">MinAI Answers</Link> / {answer.category}
        </p>
        <h1 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6">
          {answer.question}
        </h1>
        <p className="text-xl text-slate-900 mb-6">{answer.answer}</p>
        {answer.details?.length ? (
          <ul className="list-disc pl-6 mb-6 space-y-2">
            {answer.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        ) : null}
        <h2 className="text-lg font-bold text-slate-900 mt-10 mb-3">Learn more</h2>
        <ul className="list-disc pl-6 mb-6 space-y-1">
          {answer.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
        {related.length ? (
          <>
            <h2 className="text-lg font-bold text-slate-900 mt-10 mb-3">Related questions</h2>
            <ul className="list-disc pl-6 mb-6 space-y-1">
              {related.map((a) => (
                <li key={a.slug}>
                  <Link href={`/answers/${a.slug}`}>{a.question}</Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <p className="text-sm text-slate-500 mt-10">
          Published {formatDate(answer.published)}
          {answer.updated ? ` · Updated ${formatDate(answer.updated)}` : ""} · Answered by the MinAI team
        </p>
      </article>
    </div>
  );
}
