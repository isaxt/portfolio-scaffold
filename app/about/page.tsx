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
      <h3 className="mb-2 font-display text-[1.25rem] italic text-signal">{title}</h3>
      <ul>
        {items.map((item) => (
          <li
            key={`${item.org}-${item.role}`}
            className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-0.5 border-b border-line py-3"
          >
            <p className="text-[0.9375rem] font-medium leading-snug text-ink">{item.org}</p>
            <p className="max-w-[7.5rem] text-right font-mono text-[0.6875rem] uppercase leading-snug tracking-[0.08em] text-ink-60">
              {item.when}
            </p>
            <p className="text-[0.875rem] leading-snug text-ink-60">{item.role}</p>
            <p className="text-right text-[0.875rem] leading-snug text-ink-60">{item.type}</p>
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
    <div className="pt-28 sm:pt-32">
      {/*
        First screen holds the essentials, like a profile: experience on the
        left, intro in the middle, photo and details on the right. Below lg
        it stacks as intro, photo, experience.
      */}
      <Section spacing="tight">
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[18rem_minmax(0,1fr)_17rem] xl:gap-x-16">
          {/* Intro */}
          <div className="md:col-start-1 md:row-start-1 lg:col-start-2">
            <h1 className="font-display text-display-md italic text-ink">
              I&rsquo;m <span className="text-signal">Isa</span>, a designer who
              also writes the code.
            </h1>

            <div className="mt-6 max-w-[62ch] space-y-4 text-[0.9375rem] leading-[1.75] text-prose">
              <p className="text-body-lg leading-snug text-ink">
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

            <div className="mt-8 max-w-[62ch]">
              <h2 className="mb-2 font-display text-[1.25rem] italic text-signal">Right now</h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8">
                {RIGHT_NOW.map((item) => (
                  <div key={item.label} className="border-b border-line py-2.5">
                    <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-60">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[0.9375rem] leading-snug text-prose">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Photo + details */}
          <aside className="md:col-start-2 md:row-start-1 md:row-span-2 lg:col-start-3 lg:row-span-1">
            <div className="relative mx-auto w-full max-w-[18rem] md:mx-0">
              <div aria-hidden className="absolute inset-0 rotate-[3deg] rounded-sm bg-panel" />
              <div className="relative aspect-[4/5] -rotate-[1.5deg] overflow-hidden rounded-sm bg-cream">
                <Image
                  src="/photos/isa.jpg"
                  alt="Isabella Tedesco"
                  fill
                  priority
                  sizes="(min-width: 768px) 272px, 288px"
                  className="object-cover"
                />
              </div>
            </div>

            <dl className="mt-8">
              {DETAILS.map((d) => (
                <div
                  key={d.label}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-2.5"
                >
                  <dt className="whitespace-nowrap font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-60">
                    {d.label}
                  </dt>
                  <dd className="text-right text-[0.875rem] text-ink">{d.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {SKILLS.map((skill) => (
                <Tag key={skill} className="px-2 py-0.5 text-[0.625rem]">
                  {skill}
                </Tag>
              ))}
            </div>
          </aside>

          {/* Experience */}
          <div className="space-y-8 md:col-start-1 md:row-start-2 lg:col-start-1 lg:row-start-1">
            <ExperienceList title="Currently" items={current} />
            <ExperienceList title="Previously" items={previous} />
          </div>
        </div>
      </Section>

      <Section eyebrow="Isa out and about" className="border-t border-line">
        <p className="-mt-2 mb-6 max-w-prose text-[0.9375rem] text-ink-60">
          Me, my friends, and the fun stuff in between.
        </p>
        <OutAndAbout />
      </Section>
    </div>
  );
}
