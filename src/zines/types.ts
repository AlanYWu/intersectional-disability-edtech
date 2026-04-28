export type SceneKind =
  | "title"
  | "stat"
  | "quote"
  | "story"
  | "image"
  | "callout"
  | "body"
  | "endnote";

export interface Scene {
  id: string;
  kind: SceneKind;
  heading?: string;
  body?: string;
  image?: { src: string; alt: string; caption?: string };
  pullquote?: { text: string; attribution?: string };
  stat?: { value: string; label: string; source?: string };
  motion?: {
    enter?: "fade" | "slide-up" | "type-in";
    sticky?: boolean;
  };
}

export interface Zine {
  slug: "intro" | "advocacy";
  title: string;
  subtitle: string;
  estimatedReadMin: number;
  accent: { primary: string; secondary: string; ink: string };
  scenes: Scene[];
}

export type RenderMode = "scrolly" | "paged";
