import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projectCategories, toCard } from "@/lib/data/projects";

export default function Projects() {
  return (
    <div className="pt-40">
      <Section>
        <h1 className="max-w-2xl font-display text-display-lg italic text-signal">Work</h1>
        <p className="mt-4 max-w-prose text-body-lg text-ink-60">
          Product design, websites, books and installations. Each case study
          shows the process along with the finished piece.
        </p>
      </Section>

      {projectCategories.map((category, i) => (
        <Section
          key={category.name}
          eyebrow={category.name}
          eyebrowVariant="category"
          className={i === 0 ? "border-t border-line" : "border-t border-line pt-0"}
        >
          <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {category.projects.map((project) => (
              <ProjectCard key={project.slug} project={toCard(project)} />
            ))}
          </div>
        </Section>
      ))}
    </div>
  );
}
