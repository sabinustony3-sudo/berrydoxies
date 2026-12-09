import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, SampleNotice, pageHead } from "@/components/kattypups/shell";
import { PuppyCard } from "@/components/kattypups/puppy-card";
import { useFavorites } from "@/components/kattypups/favorites";
import { pups } from "@/lib/pups";
export const Route = createFileRoute("/saved")({
  head: () =>
    pageHead(
      "Your Saved Puppies",
      "Keep your favorite Berry's Doxies Dachshund companions close to your heart.",
    ),
  component: Saved,
});
function Saved() {
  const { ids } = useFavorites();
  const saved = pups.filter((p) => ids.includes(p.id));
  return (
    <>
      <PageHeading
        eyebrow="A LITTLE PLACE IN YOUR HEART"
        title="Your Saved Puppies"
        description="The little companions you’d love to get to know."
      />
      <section className="container section saved-section">
        {saved.length ? (
          <>
            <SampleNotice />
            <div className="puppy-grid">
              {saved.map((p) => (
                <PuppyCard key={p.id} pup={p} />
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <Heart />
            <h2>A little love, saved for later.</h2>
            <p>Your favorite little companions will appear here.</p>
            <Button asChild size="lg">
              <Link to="/puppies">
                Explore Our Puppies <ArrowUpRight />
              </Link>
            </Button>
          </div>
        )}
      </section>
    </>
  );
}
