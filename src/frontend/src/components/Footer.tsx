import { Link } from "@tanstack/react-router";
import { SiFacebook, SiInstagram } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-espresso text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="mb-4">
              <p className="font-serif text-gold text-2xl font-bold">
                MVP CAFE
              </p>
              <p className="font-script text-beige text-base mt-1">
                Your Perfect Coffee Moment
              </p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              A cozy corner in Surat for coffee lovers. Premium brews, warm
              ambiance, and great food — all for dine-in & takeaway.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-gold text-lg font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", to: "/" },
                { label: "Menu", to: "/menu" },
                { label: "Events", to: "/events" },
                { label: "Contact", to: "/contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-gold text-lg font-semibold mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-1 text-sm text-white/60">
              <li className="flex justify-between gap-4">
                <span>Monday – Sunday</span>
                <span className="text-white/80">8:00 AM – 11:00 PM</span>
              </li>
              <li className="mt-2 pt-2 border-t border-white/10">
                <span className="text-red-400 font-medium">
                  🚫 No Home Delivery
                </span>
              </li>
              <li className="text-white/50">Dine-in & Takeaway Only</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-gold text-lg font-semibold mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4 mb-4">
              <a
                href="https://instagram.com/mvpcafe"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/mvpcafe"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
            </div>
            <p className="text-white/50 text-xs">@mvpcafe</p>
            <p className="text-white/40 text-xs mt-1">
              Shop No. 12, Vesu Main Road
              <br />
              Surat, Gujarat 395007
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/40">
          <p>© {year} MVP Cafe. All rights reserved.</p>
          <p>
            Made with ☕ in Surat &nbsp;|&nbsp;{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold transition-colors"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
