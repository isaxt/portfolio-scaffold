import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Tag } from "@/components/ui/Tag";
import { PAPERS } from "@/lib/data/research";

const INTERESTS = [
  {
    title: "Mental models of adaptive interfaces",
    body: "How people form and revise expectations when an interface changes based on context or generated content.",
  },
  {
    title: "Trust calibration in agentic tools",
    body: "Which interface signals help people trust an AI system the right amount, not too much and not too little.",
  },
  {
    title: "Design systems as shared language",
    body: "Tokens and components as the way designers, engineers and now AI collaborators agree on what things are.",
  },
];

export default function Research() {
  return (
    <div className="pt-40">
      <Section>
        <h1 className="max-w-2xl font-display text-display-lg">Research</h1>
        <p className="mt-4 max-w-prose text-body-lg text-ink-60">
          Writing on AI, media and the politics of interfaces. Most of these
          papers also turned into something you can click through.
        </p>
      </Section>

      <Section eyebrow="Papers" className="border-t border-line">
        <ul className="border-t border-line">
          {PAPERS.map((paper) => (
            <li key={paper.title} className="border-b border-line">
              <details className="group py-8">
                <summary
                  className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden"
                  data-cursor="view"
                  data-cursor-label="Open"
                >
                  <div>
                    <p className="font-mono text-label uppercase tracking-[0.1em] text-ink-60">
                      {paper.date} · {paper.course}
                    </p>
                    <h2 className="mt-3 max-w-3xl font-display text-display-sm italic text-ink transition-colors duration-400 group-hover:text-signal">
                      {paper.title}
                    </h2>
                  </div>
                  <span
                    aria-hidden
                    className="mt-1 font-mono text-body-lg text-ink-60 transition-transform duration-400 ease-signature group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
                  <div className="space-y-5 text-body leading-[1.8] text-prose">
                    {paper.question && (
                      <p className="border-l-2 border-signal pl-4 font-display text-[1.25rem] italic leading-snug text-ink">
                        {paper.question}
                      </p>
                    )}
                    <p>{paper.summary}</p>
                  </div>
                  <div>
                    <p className="font-mono text-label uppercase tracking-[0.1em] text-ink-60">
                      Instructor
                    </p>
                    <p className="mt-1.5 text-body">{paper.instructor}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {paper.frameworks.map((f) => (
                        <Tag key={f}>{f}</Tag>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={paper.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-ink px-5 py-2.5 font-mono text-label uppercase tracking-[0.1em] transition-colors duration-400 ease-signature hover:bg-ink hover:text-cream"
                      >
                        Read the paper ↗
                      </a>
                      {paper.project && (
                        <Link
                          href={`/projects/${paper.project.slug}`}
                          className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-2.5 font-mono text-label uppercase tracking-[0.1em] text-ink-60 transition-colors duration-400 ease-signature hover:border-ink hover:text-ink"
                        >
                          {paper.project.label} →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Interests" className="border-t border-line">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {INTERESTS.map((item) => (
            <div key={item.title}>
              <h2 className="font-display text-display-sm">{item.title}</h2>
              <p className="mt-3 text-body text-ink-60">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
