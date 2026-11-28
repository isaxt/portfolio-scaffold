import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Tag } from "@/components/ui/Tag";
import { OutAndAbout } from "@/components/ui/OutAndAbout";
import { EXPERIENCE, type Experience } from "@/lib/data/experience";

const DETAILS = [
  { label: "Based in", value: "New York City" },
  { label: "School", value: "Parsons School of Design" },
  { label: "Major", value: "Design & Technology" },
  { label: "Minors", value: "Communication Design, STM" },
  { label: "Originally", value: "Bay Area, CA" },
];

const SKILLS = [
  "Web Design",
  "HCI",
  "Design Systems",
  "Creative Coding",
  "AI / ML",
  "Interactive Systems",
  "Visual Communication",
  "Multimedia Art",
];

const RIGHT_NOW = [
  { label: "Building", value: "This portfolio, iteratively + textile installation" },
  { label: "Exploring", value: "Trust calibration in agentic interfaces + corporate web design" },
  { label: "Reading", value: "Anything by Jasmine Sun" },
  { label: "Listening to", value: "6arelyhuman, asteria, or kets4eki" },
];

function ExperienceList({ title, items }: { title: string; items: Experience[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h2 className="label-caps mb-4">{title}</h2>
      <ul className="border-t border-line">
        {items.map((item) => (
          <li
            key={`${item.org}-${item.role}`}
            className="grid grid-cols-1 gap-1 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
          >
            <p className="text-body">
              <span className="text-ink">{item.org}</span>
              <span className="text-ink-60"> · {item.role}</span>
            </p>
            <p className="font-mono text-label uppercase tracking-[0.1em] text-ink-60">
              {item.when} · {item.type}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  const current = EXPERIENCE.filter((e) => e.current);
  const previous = EXPERIENCE.filter((e) => !e.current);

  return (
    <div className="pt-40">
      <Section>
        <p className="label-caps mb-6">About</p>
        <h1 className="max-w-2xl font-display text-display-lg italic">
          I&rsquo;m <span className="text-signal">Isa</span>, a designer who
          also writes the code.
        </h1>
      </Section>

      <Section className="border-t border-line">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-7 text-body text-prose leading-[1.9]">
            <p className="font-display text-display-sm italic leading-snug text-ink">
              Most of my work starts with one question: what happens to a
              person when they use this, and can the interface make the
              technology underneath easier to see?
            </p>
            <p>
              I&rsquo;m Isabella, Isa for short. I grew up in the Bay Area and
              now live in New York, where I study at Parsons School of Design.
              I major in{" "}
              <span className="border-b border-signal text-signal">Design and Technology</span>{" "}
              and minor in{" "}
              <span className="border-b border-signal text-signal">Communication Design</span>{" "}
              and{" "}
              <span className="border-b border-signal text-signal">
                Society, Technology, and Management
              </span>
              .
            </p>
            <p>
              I didn&rsquo;t take a straight line here. I was headed toward
              medicine and kept making things on the side, until the side
              project won. Making is how I figure out what I think.
            </p>
            <p>
              These days I work on front-end web design, HCI research and
              design systems that have to account for AI. I care about how an
              interface is built and how it feels to the person using it, and
              I don&rsquo;t think you can do one well without the other.
            </p>
            <p>
              On a project I usually move between research, strategy, visual
              design and code. Some weeks that means writing a research paper
              on generative AI; others it means debugging an EEG headset or
              wiring sensors into a knitted textile. The overlap between
              disciplines is where I tend to find the problems worth working on.
            </p>
          </div>

          <aside className="border-t border-line pt-8 lg:border-t-0 lg:pt-0">
            <div className="relative mb-8 aspect-[4/5] w-full overflow-hidden bg-cream">
              <Image
                src="/photos/isa.jpg"
                alt="Isabella Tedesco"
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover"
              />
            </div>

            <dl>
              {DETAILS.map((d) => (
                <div
                  key={d.label}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-4"
                >
                  <dt className="whitespace-nowrap font-mono text-label uppercase tracking-[0.1em] text-ink-60">
                    {d.label}
                  </dt>
                  <dd className="text-right text-body">{d.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </aside>
        </div>
      </Section>

      <Section eyebrow="Experience" className="border-t border-line">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <ExperienceList title="Currently" items={current} />
          <ExperienceList title="Previously" items={previous} />
        </div>
      </Section>

      <Section eyebrow="Right now" className="border-t border-line">
        <div className="grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
          {RIGHT_NOW.map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
              <div>
                <p className="font-mono text-label uppercase tracking-[0.1em] text-ink-60">
                  {item.label}
                </p>
                <p className="mt-1 text-body text-prose">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Isa out and about" className="border-t border-line">
        <p className="mb-8 max-w-prose text-body text-ink-60">
          Me, my friends, and the fun stuff in between.
        </p>
        <OutAndAbout />
      </Section>
    </div>
  );
}
