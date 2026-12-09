import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, pageHead } from "@/components/kattypups/shell";
import { faqs } from "@/data/faq";
export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "Your Questions, Answered",
      "Find information about puppy inquiries, preparation, records and pickup arrangements at Berry's Doxies.",
    ),
  component: FAQ,
});
function FAQ() {
  return (
    <>
      <PageHeading
        eyebrow="A LITTLE GUIDANCE"
        title="Your questions, answered."
        description="A thoughtful beginning starts with a conversation."
      />
      <section className="container faq-layout">
        <p className="sample-notice">
          Owner-specific policies and arrangements are awaiting confirmation.
        </p>
        {faqs.map((f) => (
          <details key={f.question}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
        <div className="faq-contact">
          <h3>Still have a question?</h3>
          <Button variant="outline" asChild>
            <Link to="/contact">
              Let’s talk <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
