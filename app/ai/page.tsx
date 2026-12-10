import { Section } from "@/components/layout/Section";
import { SystemGraph } from "@/components/hero/SystemGraph";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects, toCard } from "@/lib/data/projects";

const THEMES = [
  "Human–AI collaboration",
  "Generative interfaces",
  "Agent design",
  "Prompt-shaped UI",
  "Adaptive components",
  "Future interfaces",
];

// Projects where AI is part of how the thing works, not just the topic.
const AI_PROJECTS = ["dreamee", "curiosity-agent", "unsubtle", "synthra", "fighting-robots", "post-agi-lab"];

export default function AI() {
  const related = AI_PROJECTS.map((slug) => projects.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <div className="pt-40">
      <Section>
        <h1 className="max-w-2xl font-display text-display-lg">
          Interfaces for intelligent systems
        </h1>
        <p className="mt-4 max-w-prose text-body-lg text-ink-60">
          What happens to interface conventions when the content, and
          sometimes the layout, is generated instead of fixed? I keep coming
          back to that question from both sides: building with AI, and
          writing about what it changes.
        </p>
      </Section>

      <Section eyebrow="Themes" className="border-t border-line">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-wrap gap-3">
            {THEMES.map((theme) => (
              <span
                key={theme}
                className="rounded-full border border-line px-4 py-2 font-mono text-caption uppercase tracking-[0.08em] text-ink-60"
              >
                {theme}
              </span>
            ))}
          </div>
          <SystemGraph />
        </div>
      </Section>

      <Section eyebrow="Projects with AI inside" className="border-t border-line">
        <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((project) => (
            <ProjectCard key={project.slug} project={toCard(project)} />
          ))}
        </div>
      </Section>

      <Section eyebrow="In progress" className="border-t border-line">
        <div className="max-w-2xl rounded-md border border-dashed border-line bg-panel/60 p-8">
          <p className="font-mono text-label uppercase tracking-[0.1em] text-signal">
            Coming soon
          </p>
          <p className="mt-3 font-display text-display-sm italic text-ink">
            Small interactive prototypes
          </p>
          <p className="mt-3 text-body text-ink-60">
            I&rsquo;m building a few live experiments for this page around
            trust calibration in agentic interfaces. Until they&rsquo;re
            ready, the projects above are where this thinking shows up.
          </p>
        </div>
      </Section>
    </div>
  );
}
