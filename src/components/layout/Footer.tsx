import { Link } from "react-router-dom";
import { Wrench, Mail, MapPin, Phone, Globe, MessageCircle, Send } from "lucide-react";

const categories = [
  "Electricians", "Plumbers", "Mechanics", "Cleaners", "Painters", "Carpenters",
];

export function Footer() {
  return (
    <footer className="bg-night text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-white">
                <Wrench size={18} strokeWidth={2.5} />
              </span>
              <span className="font-display font-bold text-lg text-white">
                FixFinder Rwanda
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The trusted way to find verified electricians, plumbers, mechanics,
              and skilled professionals across Kigali — no more asking around.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Globe, MessageCircle, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">Categories</h4>
            <ul className="space-y-2.5">
              {categories.map((c) => (
                <li key={c}>
                  <Link to="/search" className="text-sm text-slate-400 hover:text-white transition-colors">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li><Link to="/" className="text-sm text-slate-400 hover:text-white transition-colors">About</Link></li>
              <li><Link to="/become-verified" className="text-sm text-slate-400 hover:text-white transition-colors">Become verified</Link></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">How it works</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Trust &amp; safety</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <MapPin size={16} className="mt-0.5 shrink-0" /> Kigali, Rwanda
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <Phone size={16} className="mt-0.5 shrink-0" /> +250 788 000 000
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <Mail size={16} className="mt-0.5 shrink-0" /> hello@fixfinder.rw
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © 2026 FixFinder Rwanda. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Built for Kigali, by people who got tired of asking around.
          </p>
        </div>
      </div>
    </footer>
  );
}
