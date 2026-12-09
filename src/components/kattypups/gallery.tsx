import { Photo } from "./photo";
import { images } from "@/lib/images";
const labels = [
  "Little everyday moments",
  "A cozy afternoon",
  "Small paws, big adventures",
  "Together is a lovely place",
];
const captions = [
  {
    title: "Building a family",
    text: "Bring your new family member at home and build your family with ease",
  },
  {
    title: "Snuggle potato",
    text: "Family: a little bit of crazy, a little bit of loud, and a whole lot of love.",
  },
  {
    title: "Furry fortress",
    text: "Family isn’t just an important thing, it’s everything.",
  },
];
export function Gallery() {
  return (
    <>
      <div className="gallery-grid">
        {images.gallery.map((src, i) => (
          <div
            key={i}
            className="gallery-tile"
            aria-label={`Gallery photo ${i + 1}`}
          >
            <Photo src={src} label={labels[i] ?? "Gallery photo"} />
            <span className="gallery-caption">
              <span className="gallery-caption-title">{captions[i]?.title ?? ""}</span>
              <span className="gallery-caption-text">{captions[i]?.text ?? ""}</span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
