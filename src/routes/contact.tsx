import { createFileRoute } from "@tanstack/react-router";
import { Mail, Heart } from "lucide-react";
import { PageHeading, pageHead } from "@/components/kattypups/shell";
import { InquiryForm } from "@/components/kattypups/inquiry-form";
import { site } from "@/config/site";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Let’s Talk",
      "Start a conversation with Berry's Doxies about your next little Dachshund companion.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <>
      <PageHeading
        eyebrow="WE’D LOVE TO HEAR FROM YOU"
        title="Let’s start with a hello."
        description="A question, a little curiosity, or a puppy that’s caught your eye — we’re happy to talk."
      />
      <section className="container contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">A LITTLE CONVERSATION. A BIG CONNECTION.</p>
          <h2>
            Your next chapter
            <br />
            could start right here.
          </h2>
          <p>
            Tell us a little about yourself, your home, and the companion you’re hoping to welcome.
            We look forward to getting to know you.
          </p>
          <div className="contact-note">
            <Mail size={25} strokeWidth={1.3} />
            <h3>Send a little hello.</h3>
            <p>
              {site.email ? (
                <a href={`mailto:${site.email}`}>{site.email}</a>
              ) : (
                "Our verified contact email is coming soon."
              )}
            </p>
          </div>
          <div className="contact-note">
            <Heart size={25} strokeWidth={1.3} />
            <h3>No rush. Just the right fit.</h3>
            <p>
              This is an inquiry, not a reservation. Puppy information is currently illustrative and
              will be confirmed by the owner.
            </p>
          </div>
        </div>
        <InquiryForm />
      </section>
    </>
  );
}
