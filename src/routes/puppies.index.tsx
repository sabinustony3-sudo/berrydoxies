import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, SampleNotice, pageHead } from "@/components/kattypups/shell";
import { PuppyCard } from "@/components/kattypups/puppy-card";
import { QuizBand } from "@/components/kattypups/quiz";
import { pups, filterPups, emptyFilters, coats, type Filters } from "@/lib/pups";
export const Route = createFileRoute("/puppies/")({
  head: () =>
    pageHead(
      "Meet Our Puppies",
      "Explore Berry's Doxies Dachshund personalities, filter by your preferences, and save your favorite little companions.",
    ),
  component: Puppies,
});
const fields = [
  {
    key: "coat",
    label: "Coat color",
    options: coats.map((c) => [c, c.replace("-", " & ")] as const),
  },
  {
    key: "sex",
    label: "Gender",
    options: [
      ["Female", "Female"],
      ["Male", "Male"],
    ],
  },
  {
    key: "energy",
    label: "Energy level",
    options: [
      ["calm", "Calm"],
      ["playful", "Playful"],
    ],
  },
  {
    key: "space",
    label: "Living environment",
    options: [
      ["apartment", "Apartment"],
      ["yard", "Home with yard"],
    ],
  },
  {
    key: "company",
    label: "Household",
    options: [
      ["solo", "Solo companion"],
      ["family", "Family"],
    ],
  },
  {
    key: "status",
    label: "Availability",
    options: [
      ["available", "Available"],
      ["reserve", "Reserve"],
    ],
  },
] satisfies {
  key: keyof Filters;
  label: string;
  options: readonly (readonly [string, string])[];
}[];
function Puppies() {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [show, setShow] = useState(false);
  const results = filterPups(pups, filters);
  const active = fields.filter((f) => filters[f.key]);
  const change = (key: keyof Filters, value: string) =>
    setFilters((old) => ({ ...old, [key]: value }));
  return (
    <>
      <PageHeading
        eyebrow="LITTLE LEGS. BIG PERSONALITIES."
        title="Meet Our Puppies"
        description="Explore our little Dachshunds and discover the companion that’s right for you."
      />
      <section className="container browse-section">
        <SampleNotice />
        <div className="browse-toolbar">
          <div className="search-field">
            <Search />
            <input
              aria-label="Search puppies"
              placeholder="Search a name, coat, or personality…"
              value={filters.search}
              onChange={(e) => change("search", e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            className="filter-toggle"
            aria-expanded={show}
            aria-controls="puppy-filters"
            onClick={() => setShow((v) => !v)}
          >
            <SlidersHorizontal /> Filters{active.length ? ` (${active.length})` : ""}
          </Button>
          <select
            className="sort-select"
            aria-label="Sort puppies"
            value={filters.sort}
            onChange={(e) => change("sort", e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
            <option value="age">Age: youngest first</option>
          </select>
        </div>
        <div id="puppy-filters" className={`filters ${show ? "filters-open" : ""}`}>
          {fields.map((f) => (
            <label key={f.key}>
              {f.label}
              <select
                aria-label={f.label}
                value={filters[f.key]}
                onChange={(e) => change(f.key, e.target.value)}
              >
                <option value="">All</option>
                {f.options.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        {active.length || filters.search ? (
          <div className="active-filters">
            {active.map((f) => (
              <Button key={f.key} variant="ghost" size="sm" onClick={() => change(f.key, "")}>
                {f.label}: {filters[f.key]} <X />
              </Button>
            ))}
            {filters.search ? (
              <Button variant="ghost" size="sm" onClick={() => change("search", "")}>
                Search: {filters.search} <X />
              </Button>
            ) : null}
            <Button variant="link" size="sm" onClick={() => setFilters(emptyFilters)}>
              <RotateCcw /> Clear filters
            </Button>
          </div>
        ) : null}
        <div className="result-line">
          <span aria-live="polite">
            {results.length} little {results.length === 1 ? "companion" : "companions"}
          </span>
          <span>Development sample listings</span>
        </div>
        {results.length ? (
          <div className="puppy-grid">
            {results.map((p) => (
              <PuppyCard key={p.id} pup={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search />
            <h2>No little paws here just yet.</h2>
            <p>Try a different search or give your filters a fresh start.</p>
            <Button variant="outline" onClick={() => setFilters(emptyFilters)}>
              <RotateCcw /> Clear filters
            </Button>
          </div>
        )}
      </section>
      <QuizBand />
    </>
  );
}
