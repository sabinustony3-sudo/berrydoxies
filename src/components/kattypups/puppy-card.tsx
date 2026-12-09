import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Pup } from "@/lib/pups";
import { useFavorites } from "./favorites";
import { Photo } from "./photo";
export function PuppyCard({ pup }: { pup: Pup }) {
  const { ids, toggle } = useFavorites();
  const saved = ids.includes(pup.id);
  return (
    <article className="puppy-card">
      <div className="puppy-image">
        <Link to="/puppies/$id" params={{ id: pup.id }} aria-label={`Meet ${pup.name}`}>
          <Photo src={pup.image} label={`${pup.name}’s portrait`} />
        </Link>
        <span className={`availability ${pup.status === "reserve" ? "on-hold" : ""}`}>
          <i />
          {pup.status === "available" ? "Available" : "Reserve"} · Sample
        </span>
        <Button
          variant="photo"
          size="icon"
          className="save-pup"
          onClick={() => toggle(pup.id)}
          aria-label={`${saved ? "Unsave" : "Save"} ${pup.name}`}
          aria-pressed={saved}
          title={`${saved ? "Unsave" : "Save"} ${pup.name}`}
        >
          <Heart className={saved ? "heart-filled" : ""} />
        </Button>
      </div>
      <div className="puppy-info">
        <div className="puppy-title">
          <h3>{pup.name}</h3>
          <span>
            {pup.sex} · {pup.weeks} weeks
          </span>
        </div>
        <p className="coat-label">{pup.coatLabel} Dachshund</p>
        <p className="puppy-blurb">{pup.blurb}</p>
        <Button variant="link" asChild className="details-link">
          <Link to="/puppies/$id" params={{ id: pup.id }}>
            View details <ArrowUpRight />
          </Link>
        </Button>
        {pup.status === "available" ? (
          <Button asChild className="inquire-link">
            <Link to="/puppies/$id" params={{ id: pup.id }} hash="inquiry">
              Adopt <ArrowUpRight />
            </Link>
          </Button>
        ) : null}
      </div>
    </article>
  );
}
