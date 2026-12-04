import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Callout = { label: string; text: string; at?: [number, number] };
type Img = { src: string; alt: string };
export type Print = Img & Size & { caption: string; ai?: boolean };
type Size = { width: number; height: number };

export type Project = {
  title: string;
  slug: string;
  plate: number;
  order: number;
  draft?: boolean;
  summary: string;
  role: string;
  year: string | number;
  status: string;
  type: string;
  stack: string[];
  ai?: boolean;
  aiNote?: string;
  aiImage?: Img;
  aiCallouts?: Callout[];
  links?: { live?: string; repo?: string; caseStudy?: string };
  cover: string;
  coverAlt: string;
  callouts?: Callout[];
  metrics?: { label: string; value: string }[];
  measureLead?: string;
  testimonial?: { quote?: string; name?: string; role?: string };
  images?: Img[];
  coverSize: Size;
  prints: Print[];
  outcome?: string;
  notes: { heading: string; items: string[] }[];
};

// Splits the markdown body into its "## " sections: { heading: paragraphs-or-bullets[] }.
function sections(body: string) {
  const out: Record<string, string[]> = {};
  for (const chunk of body.split(/^## /m).slice(1)) {
    const [heading, ...rest] = chunk.split(/\r?\n/);
    out[heading.trim()] = rest
      .join("\n")
      .split(/\n\s*\n|\n(?=- )/)
      .map((t) => t.replace(/^- /, "").replace(/\s+/g, " ").trim())
      .filter(Boolean);
  }
  return out;
}

const firstSentence = (t?: string) => t?.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? t;

const root = process.cwd();

// shortcut: reads PNG and SVG (viewBox) only; add a JPEG/WebP branch if screenshots arrive in those formats.
function imageSize(src: string): Size {
  const buf = fs.readFileSync(path.join(root, "public", src));
  if (buf.toString("ascii", 1, 4) === "PNG") return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  const vb = /viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"/.exec(buf.toString("utf8", 0, 2000));
  if (vb) return { width: +vb[1], height: +vb[2] };
  throw new Error(`Can't read image size of ${src}: use a PNG, or an SVG with a viewBox.`);
}

export function getProjects(): Project[] {
  const dir = path.join(root, "content/projects");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => matter(fs.readFileSync(path.join(dir, f), "utf8")))
    .filter((m) => !m.data.draft)
    .map(({ data, content }) => {
      const p = data as Project;
      const s = sections(content);
      // Secondary prints: every extra image, with the AI pipeline diagram (if any) last and captioned by aiNote.
      const extra = (p.images ?? []).filter((im) => im.src !== p.aiImage?.src);
      const prints: Print[] = extra.map((im) => ({ ...im, ...imageSize(im.src), caption: im.alt }));
      if (p.aiImage?.src)
        prints.push({ ...p.aiImage, ...imageSize(p.aiImage.src), caption: p.aiNote || p.aiImage.alt, ai: true });
      return {
        ...p,
        coverSize: imageSize(p.cover),
        prints,
        outcome: firstSentence(s["Outcome"]?.[0]),
        notes: ["Technical notes", "What I'd do next"]
          .filter((h) => s[h]?.length)
          .map((h) => ({ heading: h, items: s[h] })),
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getMethod(): { name: string; text: string }[] {
  return matter(fs.readFileSync(path.join(root, "content/method.md"), "utf8")).data.steps;
}
