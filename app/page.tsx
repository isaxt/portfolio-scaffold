import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PortraitOrbit } from "@/components/hero/PortraitOrbit";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FunThings } from "@/components/ui/FunThings";
import { projectCategories, toCard } from "@/lib/data/projects";

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[92vh] items-center pt-32">
        <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="font-display italic text-display-xl text-signal">
              Hi, I&rsquo;m Isa!
            </h1>
            <p className="mt-6 max-w-xl font-display text-display-sm text-ink">
              I <em className="text-signal">design</em> and{" "}
              <em className="text-signal">build</em> interfaces for the moments
              when people meet complicated technology: AI, sensors, bodies,
              screens.
            </p>
            <p className="mt-6 max-w-md text-body text-ink-60">
              Frontend designer and HCI researcher, working where AI/ML meets
              design systems. Studying Design &amp; Technology at Parsons.
            </p>
            <div className="mt-10">
              <MagneticButton href="#work" cursorLabel="Scroll">
                See the work
              </MagneticButton>
            </div>
          </div>
          <PortraitOrbit />
        </Container>
      </section>

      {projectCategories.map((category, i) => (
        <Section
          key={category.name}
          id={i === 0 ? "work" : undefined}
          eyebrow={category.name}
          eyebrowVariant="category"
          spacing={i === 0 ? "default" : "tight"}
          className="scroll-mt-24 border-t border-line"
        >
          <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {category.projects.map((project) => (
              <ProjectCard key={project.slug} project={toCard(project)} />
            ))}
          </div>
        </Section>
      ))}

      <Section eyebrow="Fun things" eyebrowVariant="category" spacing="loose" reveal className="border-t border-line">
        <p className="mb-8 max-w-prose text-body text-ink-60">
          Cool projects I&rsquo;ve been a part of!
        </p>
        <FunThings />
      </Section>
    </>
  );
}
