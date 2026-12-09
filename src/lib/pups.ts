import { images } from "./images";
export type Pup = {
  id: string;
  name: string;
  sex: "Female" | "Male";
  weeks: number;
  coat: "dapple" | "black" | "cream" | "black-tan" | "chocolate" | "silver";
  coatLabel: string;
  weight: string;
  fee: number | null;
  status: "available" | "reserve";
  energy: "calm" | "playful";
  space: "apartment" | "yard";
  company: "solo" | "family";
  blurb: string;
  story: string;
  image: string;
  hero: string;
};
// DEVELOPMENT SAMPLES ONLY — replace with the owner's verified listings.
const samples = [
  [
    "sample-poppy",
    "Poppy",
    "Female",
    8,
    "cream",
    "Shaded cream",
    "calm",
    "apartment",
    "family",
    "A gentle little soul with a soft spot for cozy afternoons.",
    "reserve",
  ],
  [
    "sample-teddy",
    "Teddy",
    "Male",
    8,
    "chocolate",
    "Chocolate & tan",
    "playful",
    "yard",
    "family",
    "Curious, cheerful, and always ready for a little adventure.",
    "available",
  ],
  [
    "sample-willow",
    "Willow",
    "Female",
    8,
    "dapple",
    "Silver dapple",
    "calm",
    "apartment",
    "solo",
    "A thoughtful sweetheart who loves to stay close by.",
    "available",
  ],
  [
    "sample-archie",
    "Archie",
    "Male",
    8,
    "black-tan",
    "Black & tan",
    "playful",
    "yard",
    "family",
    "A big personality in a wonderfully little package.",
    "available",
  ],
  [
    "puppy-patches",
    "Patches",
    "Male",
    8,
    "dapple",
    "Silver dapple",
    "playful",
    "yard",
    "family",
    "A spotted sweetheart full of personality and charm.",
    "available",
  ],
  [
    "puppy-shadow",
    "Shadow",
    "Male",
    8,
    "dapple",
    "Silver dapple",
    "playful",
    "yard",
    "family",
    "An easygoing companion with a quietly curious nature.",
    "available",
  ],
  [
    "puppy-luna",
    "Luna",
    "Female",
    8,
    "dapple",
    "Silver dapple",
    "calm",
    "apartment",
    "family",
    "A gentle silver-dappled soul who loves quiet cuddles and cozy afternoons.",
    "available",
  ],
  [
    "puppy-rocky",
    "Rocky",
    "Male",
    8,
    "black-tan",
    "Black & tan",
    "playful",
    "yard",
    "family",
    "A bold little adventurer with a curious spirit and a big heart.",
    "reserve",
  ],
  [
    "puppy-max",
    "Max",
    "Male",
    8,
    "cream",
    "Shaded cream",
    "calm",
    "apartment",
    "family",
    "A sweet, gentle soul who loves cozy afternoons and quiet cuddles.",
    "reserve",
  ],
  [
    "puppy-rex",
    "Rex",
    "Male",
    8,
    "dapple",
    "Silver dapple",
    "playful",
    "yard",
    "family",
    "A lively, spotted sweetheart full of personality and charm.",
    "available",
  ],
] as const;
const weights = [
  "3.2 lbs",
  "3.5 lbs",
  "2.8 lbs",
  "3.8 lbs",
  "2.5 lbs",
  "3.1 lbs",
  "2.9 lbs",
  "3.6 lbs",
  "2.7 lbs",
  "3.0 lbs",
];

export const pups: Pup[] = samples.map((p, i) => ({
  id: p[0],
  name: p[1],
  sex: p[2],
  weeks: p[3],
  coat: p[4],
  coatLabel: p[5],
  energy: p[6],
  space: p[7],
  company: p[8],
  blurb: p[9],
  status: p[10],
  weight: weights[i],
  fee: 800,
  story:
    "Development sample: this puppy’s individual story, care information, and personality notes will be supplied by Berry's Doxies.",
  image: images.puppies[i] ?? "",
  hero: images.puppies[i] ?? "",
}));
export const featuredIds = [
  "sample-poppy",
  "sample-teddy",
  "sample-willow",
  "sample-archie",
  "puppy-patches",
  "puppy-shadow",
  "puppy-luna",
  "puppy-rocky",
  "puppy-max",
  "puppy-rex",
];
export const coats = ["dapple", "black", "cream", "black-tan", "chocolate", "silver"] as const;
export type Filters = {
  search: string;
  coat: string;
  sex: string;
  energy: string;
  space: string;
  company: string;
  status: string;
  sort: string;
};
export const emptyFilters: Filters = {
  search: "",
  coat: "",
  sex: "",
  energy: "",
  space: "",
  company: "",
  status: "",
  sort: "featured",
};
export function filterPups(data: Pup[], f: Filters): Pup[] {
  const query = f.search.trim().toLowerCase();
  const result = data.filter(
    (p) =>
      (!query || `${p.name} ${p.coatLabel} ${p.blurb}`.toLowerCase().includes(query)) &&
      (!f.coat || p.coat === f.coat) &&
      (!f.sex || p.sex === f.sex) &&
      (!f.energy || p.energy === f.energy) &&
      (!f.space || p.space === f.space) &&
      (!f.company || p.company === f.company) &&
      (!f.status || p.status === f.status),
  );
  return result.sort((a, b) =>
    f.sort === "az"
      ? a.name.localeCompare(b.name)
      : f.sort === "za"
        ? b.name.localeCompare(a.name)
        : f.sort === "age"
          ? a.weeks - b.weeks
          : featuredIds.indexOf(a.id) < 0
            ? 1
            : featuredIds.indexOf(b.id) < 0
              ? -1
              : featuredIds.indexOf(a.id) - featuredIds.indexOf(b.id),
  );
}
export type Preferences = Pick<Filters, "energy" | "space" | "company" | "coat">;
export function matchPups(data: Pup[], preferences: Preferences) {
  const keys = ["energy", "space", "company", "coat"] as const;
  const ranked = data
    .filter((p) => p.status === "available")
    .map((p) => ({
      pup: p,
      score: keys.reduce((s, k) => s + (!preferences[k] || p[k] === preferences[k] ? 1 : 0), 0),
    }))
    .sort((a, b) => b.score - a.score || a.pup.name.localeCompare(b.pup.name));
  const exact = ranked.filter((r) => r.score === 4);
  return {
    exact: exact.length > 0,
    results: (exact.length ? exact : ranked).slice(0, 3).map((r) => r.pup),
  };
}
export function puppyStats(data: Pup[]) {
  return {
    total: data.length,
    available: data.filter((p) => p.status === "available").length,
    reserve: data.filter((p) => p.status === "reserve").length,
  };
}
export function validFavorites(value: unknown): string[] {
  return Array.isArray(value)
    ? [
        ...new Set(
          value.filter(
            (id): id is string => typeof id === "string" && pups.some((p) => p.id === id),
          ),
        ),
      ]
    : [];
}
