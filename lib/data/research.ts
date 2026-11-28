/**
 * Research papers for /research, newest first. `project` links a paper to
 * the case study it grew out of, when there is one.
 */
export type Paper = {
  title: string;
  course: string;
  instructor: string;
  date: string;
  summary: string;
  question?: string;
  frameworks: string[];
  pdf: string;
  project?: { slug: string; label: string };
};

export const PAPERS: Paper[] = [
  {
    title: "The Machine in the Gallery: Robot Painters and the Double Ideological Operation",
    course: "PLVS 3500: Advanced Research Seminar, Visual Culture",
    instructor: "Kelly Konrad",
    date: "May 2026",
    question:
      "How do robot painters in gallery spaces both legitimize machine creativity and obscure the labor displacement they represent?",
    summary:
      "The word robot comes from the Czech robota, forced labor. This paper follows robot painters from Hoenich and Nam June Paik to Agnieszka Pilat's Spot robots and argues the gallery is not a neutral backdrop. It recasts industrial machines as creative subjects and turns automation's economic costs into something to admire.",
    frameworks: ["Visual culture", "Robotic art", "Labor and automation"],
    pdf: "/research/machine-in-the-gallery.pdf",
    project: { slug: "fighting-robots", label: "Related: untitled (fighting robots)" },
  },
  {
    title: "Computational Fluidity: Glitch, System, and the Politics of the Seamless Interface",
    course: "NMDS 5006: Media Theory",
    instructor: "Margaret Rhee",
    date: "May 2026",
    summary:
      "A keyword paper defining computational fluidity: the way digital systems operate and fail along a spectrum rather than a binary. Drawing on Kittler, Legacy Russell's Glitch Feminism and the QueerOS framework, it argues that glitches show how technology has always worked, and that smooth interfaces hide the labor and exclusions built into them.",
    frameworks: ["Media theory", "Glitch studies", "Queer theory", "Interface politics"],
    pdf: "/research/computational-fluidity.pdf",
    project: { slug: "computational-fluidity", label: "See the website" },
  },
  {
    title:
      "Art, Culture and Meaning in a Post-GenAI World: How Generative AI Challenges the Conditions of Human Creative Expression",
    course: "NMDS 5352: AI Deception and Manipulation",
    instructor: "Peter Asaro",
    date: "May 2026",
    summary:
      "Written from between two worlds, Silicon Valley and the New York design community, this paper asks what generative AI does to the meaning of creative work. Using Benjamin, Dewey, Sennett, Yanagi and Becker, it argues GenAI threatens the legibility of creative meaning more than creative work itself, and that culture will push back toward the handmade and difficult.",
    frameworks: ["AI ethics", "Philosophy of art", "Craft", "Art worlds"],
    pdf: "/research/art-culture-meaning-post-genai.pdf",
    project: { slug: "post-agi-lab", label: "See the Adobe website" },
  },
];
