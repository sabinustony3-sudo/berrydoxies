import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, pageHead } from "@/components/kattypups/shell";
import { Photo } from "@/components/kattypups/photo";
import { QuizBand } from "@/components/kattypups/quiz";
import { images } from "@/lib/images";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Our Story",
      "A love for Dachshunds and the little moments that make a family. Get to know Berry's Doxies.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageHeading
        eyebrow="THE HEART BEHIND BERRY'S DOXIES"
        title="A little love. A lifelong friend."
        description="Our love for Dachshunds is at the heart of everything."
      />
      <section className="container section editorial-grid">
        <div>
          <p className="eyebrow">OUR STORY</p>
          <h2>
            Some of the best things
            <br />
            come on little legs.
          </h2>
          <p>
            Since 2017, we’ve been dedicated to raising happy, healthy, and well-socialized Dachshunds
            with plenty of love and attention. Every puppy we raise is treated like family, from the
            moment they’re born until they find their forever home. Over the years, we’ve had the joy of
            bringing puppies to hundreds of loving families across the United States. We take great pride
            in doing things the right way, focusing on responsible breeding, quality care, and providing
            lifelong support to every family who welcomes one of our little ones into their home.
          </p>
          <Button variant="outline" asChild>
            <Link to="/contact">
              Say hello <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <Photo src={images.about} label="A moment of puppy care" />
      </section>
      <section className="story-band">
        <div className="container story-grid">
          <div>
            <p className="eyebrow">01 · OUR LOVE FOR DACHSHUNDS</p>
            <h3>Small dogs. Remarkable spirits.</h3>
            <p>
              Curious, distinctive, and full of personality, Dachshunds have a way of making
              ordinary days feel a little more special.
            </p>
          </div>
          <div>
            <p className="eyebrow">02 · OUR CARE PHILOSOPHY</p>
            <h3>Love in the everyday.</h3>
            <p>
              Development placeholder: our puppy care routines and approach to socialization will be
              described here by the owner, without unsupported guarantees.
            </p>
          </div>
          <div>
            <p className="eyebrow">03 · THE NEXT CHAPTER</p>
            <h3>A thoughtful start together.</h3>
            <p>
              Development placeholder: our placement process and guidance for new owners will be
              added once confirmed. Please inquire directly about your individual puppy.
            </p>
          </div>
        </div>
      </section>
      <section className="container section editorial-grid">
        <Photo src={images.hero} label="Our Dachshund family" />
        <div>
          <p className="eyebrow">A PLACE TO BELONG</p>
          <h2>
            More than a puppy.
            <br />A part of your family.
          </h2>
          <p>
            Choosing a little companion is a personal decision. Take your time, explore the
            personalities, and start a conversation about the puppy that feels right for you.
          </p>
          <Button asChild>
            <Link to="/puppies">
              Meet Our Puppies <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <QuizBand />
    </>
  );
}
