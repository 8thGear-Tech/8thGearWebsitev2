export type Tone = "green" | "magenta" | "purple";

/** `value` is shown as written; its first number counts up on scroll unless `still` is set. */
export type Stat = { value: string; label: string; note?: string; still?: boolean };

export type ReportImage = { src: string; alt: string };

export type Quote = { text: string; name: string; role: string };

export type Winner = {
  award: string;
  name: string;
  detail?: string;
  /** Set on every winner in a list to draw it as a podium, scaled to these amounts. */
  amount?: number;
};

export type Story = {
  id: string;
  eyebrow: string;
  title: string;
  body: string[];
  image: ReportImage;
  stats: Stat[];
  cards?: { eyebrow?: string; title: string; text: string }[];
  bars?: { title: string; items: { label: string; value: number }[]; note: string };
  insights?: { label: string; text: string }[];
  quote?: Quote;
  winners?: { title: string; items: Winner[] };
};

export type Pillar = {
  id: string;
  navLabel: string;
  title: string;
  summary: string;
  intro: string;
  /** The two or three figures that stand for this pillar on the overview page. */
  highlights: Stat[];
  tone: Tone;
  image: string;
  stories: Story[];
};

export type ImpactReport = {
  slug: string;
  year: string;
  title: string;
  tagline: string;
  description: string;
  cover: string;
  ogImage: string;
  heroImage: string;
  /**
   * The cover's year lettering, one transparent image per digit, placed on a `width` x `height` canvas.
   * Without it the hero draws the year in the heading font.
   */
  yearArt?: { width: number; height: number; digits: { src: string; x: number; y: number; width: number; height: number }[] };
  /** Leave out when there is no PDF: every download button is then hidden. */
  pdf?: { href: string; size: string };
  welcome: { image: ReportImage; lead: string; body: string[]; name: string; role: string };
  about: {
    image: ReportImage;
    body: string[];
    mission: string;
    clinic: { title: string; time: string; body: string[] };
    stats: Stat[];
    accreditations: string[];
  };
  glance: {
    outcomes: Stat[];
    capital: { value: string; label: string };
    inclusion: Stat[];
    goals: { number: number; title: string; color: string }[];
    hiring: { value: string; title: string; text: string };
  };
  voices: { intro: string; image: ReportImage; label: string; quote: Quote; ratings: { value: number; text: string }[] };
  vision: string;
  pillars: Pillar[];
  more: {
    intro: string;
    features: { eyebrow?: string; title: string; text: string; caption: string; stats?: Stat[]; image: ReportImage }[];
    gallery: ReportImage[];
  };
  next: {
    intro: string;
    lesson: { title: string; text: string; example: string };
    clinic: { title: string; text: string };
    plans: { title: string; text: string }[];
  };
  thanks: { intro: string; image: ReportImage; groups: { title: string; text: string; names?: string }[]; signOff: string };
  partners: { group: string; logos: { name: string; src: string }[] }[];
  closing: { image: ReportImage; title: string; text: string; email: string };
};
