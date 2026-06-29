import { useState } from "react";
import { Link } from "react-router-dom";
import {
  User, Briefcase, MapPinned, ShieldCheck, ArrowRight, ArrowLeft, PartyPopper,
} from "lucide-react";
import { Input, Select, Textarea } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { FormStepper } from "../components/sections/FormStepper";
import { FileUploadZone } from "../components/sections/FileUploadZone";
import { Reveal } from "../components/ui/Reveal";

const steps = ["Personal", "Profession", "Service area", "Documents"];

const professions = [
  "Electrician", "Plumber", "Mechanic", "Cleaner", "Painter",
  "Carpenter", "Mason", "Welder", "Gardener", "AC Technician", "Tiler", "Roofer",
];

const sectors = [
  "Kimihurura", "Kacyiru", "Remera", "Nyamirambo", "Kicukiro", "Gikondo",
  "Nyarutarama", "Kanombe", "Gisozi", "Kimironko",
];

export default function BecomeVerified() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="max-w-md text-center">
          <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-6 animate-fade-up">
            <PartyPopper size={28} />
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">
            Application submitted
          </h1>
          <p className="text-ink-soft mt-3 leading-relaxed">
            We'll review your details and documents within 2–3 business days. Once
            approved, your profile and trust ring will go live for Kigali to see.
          </p>
          <Link to="/" className="inline-block mt-7">
            <Button variant="primary">Back to home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg min-h-screen py-12 sm:py-16">
      <div className="max-w-2xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <ShieldCheck size={15} /> Free to join
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              Get your trust ring
            </h1>
            <p className="text-ink-soft mt-3 max-w-md mx-auto">
              Join hundreds of verified professionals getting found across Kigali.
              Takes about five minutes.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="bg-white rounded-2xl border border-border shadow-lifted p-6 sm:p-10">
            <FormStepper steps={steps} currentStep={step} />

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {step === 0 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-2 text-ink-soft text-sm font-medium mb-1">
                    <User size={16} /> Personal information
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Full name" placeholder="e.g. Jean Paul Mugisha" required />
                    <Input label="Phone number" type="tel" placeholder="+250 7•• ••• •••" required />
                  </div>
                  <Input label="Email (optional)" type="email" placeholder="you@example.com" />
                  <Textarea
                    label="Short bio"
                    rows={3}
                    placeholder="Tell Kigali households a bit about yourself and how you work."
                  />
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-2 text-ink-soft text-sm font-medium mb-1">
                    <Briefcase size={16} /> Profession &amp; experience
                  </div>
                  <Select label="Primary profession" defaultValue="" required>
                    <option value="" disabled>Choose your trade</option>
                    {professions.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </Select>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Years of experience" type="number" min={0} placeholder="e.g. 6" required />
                    <Input label="Starting price (RWF)" type="number" min={0} placeholder="e.g. 8000" required />
                  </div>
                  <Input label="Key skills" placeholder="e.g. Wiring, solar setup, fault diagnosis" />
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-2 text-ink-soft text-sm font-medium mb-1">
                    <MapPinned size={16} /> Service area
                  </div>
                  <Select label="Primary sector" defaultValue="" required>
                    <option value="" disabled>Choose your sector</option>
                    {sectors.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </Select>
                  <Input label="District / city" defaultValue="Kigali" />
                  <Textarea
                    label="Other areas you cover (optional)"
                    rows={2}
                    placeholder="e.g. Also available in Kicukiro and Gikondo"
                  />
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-2 text-ink-soft text-sm font-medium mb-1">
                    <ShieldCheck size={16} /> Verification documents
                  </div>
                  <FileUploadZone label="National ID" hint="A clear photo or scan of your ID card" />
                  <FileUploadZone
                    label="Certificates (optional)"
                    hint="Any trade certificates that support your experience"
                  />
                  <p className="text-xs text-ink-faint leading-relaxed">
                    Documents are reviewed by our team and never shown publicly — only
                    the verified badge appears on your profile once approved.
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-border mt-2">
                {step > 0 ? (
                  <Button type="button" variant="ghost" onClick={back} icon={<ArrowLeft size={16} />}>
                    Back
                  </Button>
                ) : (
                  <span />
                )}

                {step < steps.length - 1 ? (
                  <Button type="button" variant="primary" onClick={next} icon={<ArrowRight size={16} />} iconPosition="right">
                    Continue
                  </Button>
                ) : (
                  <Button type="submit" variant="secondary" icon={<ShieldCheck size={16} />}>
                    Submit for review
                  </Button>
                )}
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
