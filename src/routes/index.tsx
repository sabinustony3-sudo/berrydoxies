import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Heart, PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/kattypups/photo";
import { PuppyCard } from "@/components/kattypups/puppy-card";
import { MatchQuiz, QuizBand } from "@/components/kattypups/quiz";
import { Gallery } from "@/components/kattypups/gallery";
import { pageHead, SampleNotice } from "@/components/kattypups/shell";
import { pups } from "@/lib/pups";
import { images } from "@/lib/images";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Little Paws. Big Love.",
      "Meet our Dachshunds, explore their personalities, and find your little companion at Berry's Doxies.",
    ),
  component: Index,
});
function Index() {
  const [quiz, setQuiz] = useState(false);
  const reduce = useReducedMotion();
  return (
    <>
      <section className={`hero ${images.hero ? "has-photo" : ""}`}>
        <div className="hero-background">
          {images.hero ? (
            <img
              src={images.hero}
              alt="The Berry's Doxies Dachshund family curled up together"
              fetchPriority="high"
            />
          ) : null}
        </div>
        <motion.div
          className="container hero-content"
          initial={false}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">WELCOME TO BERRY'S DOXIES · DACHSHUND COMPANIONS</p>
          <h1>
            Find Your Perfect
            <br />
            Little <em>Companion.</em>
          </h1>
          <p className="hero-text">
            Discover our adorable Dachshund puppies, learn about their personalities, and find the
            little companion who belongs in your family.
          </p>
          <div className="hero-actions">
            <Button size="lg" asChild>
              <Link to="/puppies">
                Meet Our Puppies <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="cover" size="lg" onClick={() => setQuiz(true)}>
              <Heart /> Find Your Match
            </Button>
          </div>
        </motion.div>
        {!images.hero ? (
          <div className="hero-photo-note">
            <PawPrint />
            <span>Your Dachshund family photograph</span>
            <small>OWNER PHOTO TO COME</small>
          </div>
        ) : null}
        <div className="container hero-bottom">
          <span>
            <PawPrint size={13} /> Little paws. Big personalities.
          </span>
          <span>A whole lot of love.</span>
        </div>
      </section>
      <section className="section breeder-section">
        <div className="container">
          {/* Breeder profile — matches the provided screenshot */}
          <div className="text-center mb-16">
            <div
              className="breeder-photo-wrap inline-block mb-4"
              style={{
                width: 260,
                height: 260,
                borderRadius: "9999px",
                overflow: "hidden",
                border: "2px solid var(--border)",
              }}
            >
              <Photo src={images.welcome} label="Berry portrait" />
            </div>
            <h3 className="breeder-name text-xl font-semibold text-foreground mb-2">Berry</h3>
            <p className="breeder-title text-sm text-muted-foreground mb-10">
              Canine Breeder / Puppy breeder / Kennel Operator
            </p>
            <h2 className="breeder-heading text-4xl font-bold text-foreground mb-4">
              FASTEST AND SAFEST PLACE TO GET YOUR DOG
            </h2>
            <p className="breeder-subheading text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Dachshund Pride Starts Here: Celebrating the Charm of Dachshunds
            </p>
            <ul className="breeder-quotes flex flex-col gap-3 items-center text-muted-foreground italic">
              <li>"Dachshund Pride Starts Here: Celebrating the Dachshunds."</li>
              <li>"Big Hearts, Wrinkled Faces, Endless Love."</li>
              <li>"Your Go-To Source for All Things Dachshunds !"</li>
            </ul>
          </div>

          {/* Sales banner — matches the provided screenshot */}
          <div
            className="sales-banner rounded-lg p-12 text-center overflow-hidden"
            style={{
              backgroundImage: `url(${images.welcome})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h2 className="sales-heading text-3xl font-bold text-white mb-4">
              Hot Sales and Adoptions
            </h2>
            <p className="sales-text text-lg text-white mb-8 max-w-2xl mx-auto">
              Bring Home Happiness Adopt your new furry friend today and save big. Let's find your
              perfect puppy match while giving them the loving home they deserve
            </p>
            <Button size="lg">Find Out More</Button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading text-center">
            <div className="mx-auto">
              <p className="eyebrow">LIFE WITH LITTLE PAWS</p>
              <h2>The end goal is to be happy</h2>
              <p>Start your road of happiness</p>
            </div>
          </div>
          <Gallery />
        </div>
      </section>
      <section className="section available-section">
        <div className="container">
          <div className="available-content text-center">
            <h2 className="available-heading">AVAILABLE</h2>
            <p className="available-subheading">Get in touch with our available Puppies today</p>
          </div>
          <div
            className="adoption-banner"
            style={{
              backgroundImage: `url(${images.rehoming})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="adoption-content">
              <h2 className="adoption-heading">Adoption of the day!!!</h2>
              <Button size="lg" asChild>
                <Link to="/puppies">Adopt your baby now</Link>
              </Button>
            </div>
          </div>
          <div className="puppy-grid mt-12">
            {pups
              .filter((p) => p.status === "available")
              .slice(0, 3)
              .map((p) => (
                <PuppyCard key={p.id} pup={p} />
              ))}
          </div>
        </div>
      </section>
      <section className="section reviews-section">
        <div className="container">
          <p className="eyebrow">LITTLE PAWS, HAPPY HEARTS</p>
          <h2>Stories from our families.</h2>
          <div className="review-grid">
            {[
              {
                name: "Esther timber",
                subtitle: "Family story",
                text: "Our experience with Kathy was one in a million! She is so knowledgeable and kind. When we arrived to pick up our sweet girl, her and her husband welcomed us with open arms. Our little Mabel is so perfect! Everyone consistently asks where she came from due to her exceptional personality and temperament. I would highly recommend her Dachshunds for anyone looking for a miniature Dachshund!",
                image: images.reviews[3] ?? "",
              },
              {
                name: "Jennifer Stiff",
                subtitle: "Family story",
                text: "We love our Chester! Kathy was so sweet and helpful throughout this entire process. She loves all her babies and takes such good care of them you can tell she genuinely loves what she does from the questions she ask families. I HIGHLY recommend Harle",
                image: images.reviews[2] ?? "",
              },
              {
                name: "Boris steron",
                subtitle: "Family story",
                text: "I highly recommend Kathy Dachshunds. The process was extremely organized. Harle provided updates on my little baby pup throughout the process and all the information I would need to be prepared to bring him home. Kathy and her husband were so nice when we picked up our boy and our puppy is an absolutely gorgeous and sweet long haired shaded cream. Thank you Harley",
                image: images.reviews[1] ?? "",
              },
              {
                name: "James Carls",
                subtitle: "Family story",
                text: "It's been about 2 weeks since we brought our precious baby Violet home and we couldn't be happier. She is the sweetest and calmest puppy and she is so smart. She has instantly become a mommy's girl and loves having me hold her for hours and will sleep in a special pouch I bought to wear her while I'm doing things around the house. She has also bonded with her new sisters, especially Reese, my brown dachshund. I definitely recommend Kathy for your next puppy.",
                image: images.reviews[0] ?? "",
              },
              {
                name: "Emira Brosen",
                subtitle: "Family story",
                text: "We bought a puppy from this breeder 8 years ago and he just passed away from an extremely rare cause of cancer in which our internal medicine vet said is typically caused by genetic mutations. He also had seizures starting around the age of 6. We are beyond heartbroken, he had a painful life these last years, passed away too young, and deserved so much more, he was such a good boy.",
                image: images.reviews[4] ?? "",
              },
              {
                name: "Clara steron",
                subtitle: "Family story",
                text: "I can't say enough great things about our amazing experience with Kathy and her husband. Traveled there to adopt a beautiful dauchshund who was being re-homed to enjoy a life of retirement! She is the sweetest, best girl. Harley spends time to find the right home for every dog. We are forever grateful to have discovered her and our precious new family member. ❤️",
                image: images.reviews[5] ?? "",
              },
            ].map((story) => (
              <article key={story.name} className="review-card">
                <p className="review-quote">{story.text}</p>
                <div className="review-footer">
                  <Photo
                    src={story.image}
                    label={`${story.name} portrait`}
                    className="review-photo"
                  />
                  <div className="review-info">
                    <p className="review-author">{story.name}</p>
                    <p className="review-subtitle">{story.subtitle}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <QuizBand />
      <section className="final-cta">
        <div className="container">
          <p className="eyebrow">YOUR NEXT CHAPTER STARTS WITH A LITTLE PAW</p>
          <h2>
            Your New Best Friend
            <br />
            Might Be Here.
          </h2>
          <p>Take a look. You might just find the one.</p>
          <Button size="lg" asChild>
            <Link to="/puppies">
              Explore Our Puppies <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <MatchQuiz open={quiz} onOpenChange={setQuiz} />
    </>
  );
}
