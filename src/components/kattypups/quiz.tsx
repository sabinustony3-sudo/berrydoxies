import { useState } from "react";
import { Heart, ArrowRight, ArrowLeft, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { matchPups, pups, type Preferences } from "@/lib/pups";
import { PuppyCard } from "./puppy-card";
const questions = [
  {
    key: "energy",
    title: "What’s your perfect pace?",
    subtitle: "A quiet cuddle or a little adventure?",
    options: [
      ["calm", "Cozy & calm"],
      ["playful", "Playful & curious"],
    ],
  },
  {
    key: "space",
    title: "Where will your puppy call home?",
    subtitle: "Every home has its own kind of happiness.",
    options: [
      ["apartment", "Apartment or smaller home"],
      ["yard", "Home with a yard"],
    ],
  },
  {
    key: "company",
    title: "Who will be their company?",
    subtitle: "Tell us about their everyday companions.",
    options: [
      ["solo", "Mostly just me"],
      ["family", "A family or busy household"],
    ],
  },
  {
    key: "coat",
    title: "Any favorite coat color?",
    subtitle: "Sometimes your heart knows before you do.",
    options: [
      ["", "No preference"],
      ["cream", "Cream"],
      ["dapple", "Dapple"],
      ["black-tan", "Black & tan"],
      ["chocolate", "Chocolate"],
      ["black", "Black"],
      ["silver", "Silver"],
    ],
  },
] as const;
export function MatchQuiz({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Preferences>({
    energy: "",
    space: "",
    company: "",
    coat: "",
  });
  const [chosen, setChosen] = useState(false);
  const result = matchPups(pups, answers);
  const q = questions[step];
  const reset = () => {
    setStep(0);
    setAnswers({ energy: "", space: "", company: "", coat: "" });
    setChosen(false);
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) reset();
      }}
    >
      <DialogContent className={q ? "quiz-dialog" : "quiz-dialog quiz-results"}>
        <DialogTitle className="font-display">{q ? q.title : "Your little companions"}</DialogTitle>
        <DialogDescription>
          {q
            ? q.subtitle
            : result.exact
              ? "These sample personalities match your preferences."
              : "No exact match — these available sample puppies are the closest fit."}
        </DialogDescription>
        <p className="eyebrow">
          {q ? `QUESTION ${step + 1} OF 4` : "SAMPLE MATCHES · NOT REAL LISTINGS"}
        </p>
        {q ? (
          <>
            <div className="quiz-options">
              {q.options.map(([value, label]) => (
                <Button
                  key={value}
                  variant={chosen && answers[q.key] === value ? "default" : "outline"}
                  onClick={() => {
                    setAnswers((old) => ({ ...old, [q.key]: value }));
                    setChosen(true);
                  }}
                  aria-pressed={chosen && answers[q.key] === value}
                >
                  {label}
                </Button>
              ))}
            </div>
            <div className="quiz-navigation">
              <Button
                variant="ghost"
                disabled={step === 0}
                onClick={() => {
                  setStep((s) => s - 1);
                  setChosen(true);
                }}
              >
                <ArrowLeft /> Back
              </Button>
              <Button
                disabled={!chosen}
                onClick={() => {
                  setStep((s) => s + 1);
                  setChosen(false);
                }}
              >
                {step === 3 ? "See my matches" : "Next"} <ArrowRight />
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="puppy-grid match-grid">
              {result.results.map((p) => (
                <PuppyCard key={p.id} pup={p} />
              ))}
            </div>
            <Button variant="outline" onClick={reset}>
              <RotateCcw /> Start again
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
export function QuizBand() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section className="quiz-band">
        <div className="container">
          <Heart strokeWidth={1.2} />
          <div>
            <p className="eyebrow">A LITTLE HELP FROM THE HEART</p>
            <h2>Which little pup is your kind of love?</h2>
            <p>Every personality is different. Find the one that feels like you.</p>
          </div>
          <Button variant="outline" size="lg" onClick={() => setOpen(true)}>
            Find your match <ArrowRight />
          </Button>
        </div>
      </section>
      <MatchQuiz open={open} onOpenChange={setOpen} />
    </>
  );
}
