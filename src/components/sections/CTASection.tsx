import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-night px-8 sm:px-16 py-14 sm:py-20 text-center">
          <div
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--color-primary), transparent 70%)" }}
          />
          <div
            className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--color-secondary), transparent 70%)" }}
          />

          <div className="relative">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white text-balance max-w-xl mx-auto leading-tight">
              Are you a skilled professional in Kigali?
            </h2>
            <p className="mt-4 text-slate-300 max-w-md mx-auto leading-relaxed">
              Get verified, build your reputation, and get found by people who need exactly what you offer.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
              <Link to="/become-verified">
                <Button variant="primary" size="lg" icon={<ArrowRight size={18} />} iconPosition="right">
                  Get verified — it's free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
