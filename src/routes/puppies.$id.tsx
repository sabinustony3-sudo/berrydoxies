import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pups } from "@/lib/pups";
import { Photo } from "@/components/kattypups/photo";
import { useFavorites } from "@/components/kattypups/favorites";
import { InquiryForm } from "@/components/kattypups/inquiry-form";
import { SampleNotice, pageHead } from "@/components/kattypups/shell";
export const Route = createFileRoute("/puppies/$id")({
  loader: ({ params }) => {
    const pup = pups.find((p) => p.id === params.id);
    if (!pup) throw notFound();
    return pup;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData ? `Meet ${loaderData.name}` : "Puppy not found",
      loaderData
        ? `Get to know ${loaderData.name}, a sample ${loaderData.coatLabel} Dachshund profile at Berry's Doxies.`
        : "This little companion’s profile is not available.",
    ),
  component: PuppyProfile,
  notFoundComponent: () => (
    <div className="container empty-state">
      <Heart />
      <h1>Puppy not found</h1>
      <p>This little companion’s profile is no longer here.</p>
      <Button asChild>
        <Link to="/puppies">Explore Our Puppies</Link>
      </Button>
    </div>
  ),
});
function PuppyProfile() {
  const pup = Route.useLoaderData();
  const { ids, toggle } = useFavorites();
  return (
    <section className="container profile-section">
      <Link to="/puppies" className="back-link">
        <ArrowLeft size={14} /> Back to our puppies
      </Link>
      <SampleNotice />
      <div className="profile-grid">
        <div className="profile-photo-only">
          <Photo src={pup.hero} label={`${pup.name}’s portrait`} className="profile-only-photo" />
        </div>
        <div className="profile-copy">
          <span className={`availability ${pup.status === "reserve" ? "on-hold" : ""}`}>
            <i />
            {pup.status === "reserve" ? "Reserve" : "Available"} · Sample listing
          </span>
          <h1>{pup.name}</h1>
          <p className="profile-subtitle">
            {pup.sex} · {pup.weeks} weeks · {pup.coatLabel}
          </p>
          <p className="profile-description">{pup.blurb}</p>
          <dl className="profile-facts">
            <div>
              <dt>Coat</dt>
              <dd>{pup.coatLabel}</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd>{pup.weight}</dd>
            </div>
            <div>
              <dt>Energy</dt>
              <dd>{pup.energy}</dd>
            </div>
            <div>
              <dt>Ideal home</dt>
              <dd>{pup.space === "yard" ? "Home with yard" : "Apartment"}</dd>
            </div>
            <div>
              <dt>Household</dt>
              <dd>{pup.company === "family" ? "Family" : "Solo companion"}</dd>
            </div>
            {pup.fee !== null ? (
              <div>
                <dt>Fee</dt>
                <dd>{pup.fee.toLocaleString("en-US", { style: "currency", currency: "USD" })}</dd>
              </div>
            ) : null}
          </dl>
          {pup.status === "reserve" ? (
            <p className="form-note">
              This sample puppy is reserved, not available for immediate placement.
            </p>
          ) : null}
          <Button
            variant="outline"
            onClick={() => toggle(pup.id)}
            aria-pressed={ids.includes(pup.id)}
          >
            <Heart className={ids.includes(pup.id) ? "heart-filled" : ""} />
            {ids.includes(pup.id) ? "Saved to your favorites" : "Save this little companion"}
          </Button>
          <div className="profile-story">
            <h2>A little about {pup.name}</h2>
            <p>{pup.story}</p>
          </div>
        </div>
      </div>
      <div className="profile-inquiry" id="inquiry">
        <p className="eyebrow">LET’S START A CONVERSATION</p>
        <h2>{pup.status === "reserve" ? `Ask about ${pup.name}` : `Interested in ${pup.name}?`}</h2>
        <SampleNotice />
        <InquiryForm puppy={pup} />
      </div>
    </section>
  );
}
