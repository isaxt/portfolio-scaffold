import { Section } from "@/components/layout/Section";
import { WorkViews } from "@/components/ui/WorkViews";
import { projectCategories, toCard } from "@/lib/data/projects";

export default function Projects() {
  const categories = projectCategories.map((c) => ({
    name: c.name,
    projects: c.projects.map(toCard),
  }));

  return (
    <div className="pt-40">
      <Section spacing="tight">
        <h1 className="max-w-2xl font-display text-display-lg italic text-signal">Work</h1>
        <p className="mt-4 max-w-prose text-body-lg text-ink-60">
          Product design, websites, books and installations. Each case study
          shows the process along with the finished piece.
        </p>
      </Section>

      <WorkViews categories={categories} />
    </div>
  );
}
