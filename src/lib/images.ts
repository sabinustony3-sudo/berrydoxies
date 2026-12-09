import hero from "@/assets/images/hero/dachshund-family.png";
import logo from "@/assets/images/branding/logo.png";
import dapple from "@/assets/images/puppies/dapple-portrait.png";
import chocolate from "@/assets/images/puppies/chocolate-portrait.png";
import dappleHome from "@/assets/images/puppies/dapple-at-home.png";
import blackTan from "@/assets/images/puppies/black-tan-portrait.png";
import black from "@/assets/images/puppies/puppy-black.png.jpeg";
import cream from "@/assets/images/puppies/puppy-cream.png.jpeg";
import silver from "@/assets/images/puppies/puppy-silver.png.jpeg";
import rocky from "@/assets/images/puppies/rocky.jpeg";
import max from "@/assets/images/puppies/max.jpeg";
import rex from "@/assets/images/puppies/rex.jpeg";
import familyOne from "@/assets/images/gallery/family-01.png";
import familyTwo from "@/assets/images/gallery/family-02.png";
import familyThree from "@/assets/images/gallery/family-03.png";
import about from "@/assets/images/about/puppy-care-02.png";
import welcome from "@/assets/images/about/welcome-family.jpeg";
import rehoming from "@/assets/images/about/rehoming-banner.jpg";
import reviewJames from "@/assets/images/reviews/james-carls.jpg";
import reviewBoris from "@/assets/images/reviews/boris-steron.jpg";
import reviewEsther from "@/assets/images/reviews/esther-timber.jpg";
import reviewJennifer from "@/assets/images/reviews/jennifer-stiff.jpg";
import reviewEmira from "@/assets/images/reviews/emira-brosen.jpg";
import reviewClara from "@/assets/images/reviews/clara-steron.jpg";
// Owner-supplied local photographs. Listing identities remain illustrative until confirmed.
export const images = {
  logo,
  hero,
  about,
  welcome,
  rehoming,
  gallery: [familyOne, familyTwo, familyThree],
  // Keep every supplied photograph mapped here. The filenames with `.png.jpeg`
  // are JPEG files; importing them (rather than constructing public URLs) lets
  // Vite fingerprint and serve them correctly in both development and production.
  puppies: [cream, chocolate, dapple, blackTan, black, silver, dappleHome, rocky, max, rex],
  reviews: [reviewJames, reviewBoris, reviewEsther, reviewJennifer, reviewEmira, reviewClara],
};
