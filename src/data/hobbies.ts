export interface Hobby {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Percentage-based hotspot on the room scene (1536×1024 art) */
  hotspot: {
    top: string;
    left: string;
    width: string;
    height: string;
  };
}

export const hobbies: Hobby[] = [
  {
    id: "surfing",
    name: "Surfing",
    tagline: "Salt & patience",
    description:
      "Dawn sessions when the lineup is quiet. Reading swell, waiting for the right set, and the rare clean barrel that makes the paddle worth it.",
    hotspot: { top: "6%", left: "79%", width: "14%", height: "88%" },
  },
  {
    id: "watch-assembly",
    name: "Watch assembly",
    tagline: "Tiny mechanics",
    description:
      "Disassembling, cleaning, regulating. A meditation in springs and escapements — precision you can hear ticking on your wrist.",
    hotspot: { top: "52%", left: "26%", width: "10%", height: "14%" },
  },
  {
    id: "journal",
    name: "Journal",
    tagline: "Field notes",
    description:
      "Half-formed ideas, book margins, and logs from experiments that didn't work. Where thinking starts before it becomes an essay.",
    hotspot: { top: "54%", left: "40%", width: "12%", height: "14%" },
  },
  {
    id: "badminton",
    name: "Badminton",
    tagline: "Fast feet",
    description:
      "Explosive rallies and deceptive drops. The sport rewards anticipation as much as power — chess at 200 mph.",
    hotspot: { top: "8%", left: "0%", width: "16%", height: "38%" },
  },
  {
    id: "table-tennis",
    name: "Table tennis",
    tagline: "Spin doctor",
    description:
      "Late-night matches over a worn table. Reading spin off the rubber, finding angles, and the satisfaction of a clean topspin winner.",
    hotspot: { top: "52%", left: "52%", width: "14%", height: "16%" },
  },
];
