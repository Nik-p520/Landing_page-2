import { Link } from "wouter";
import { HeartPulse, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-200 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 mb-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <HeartPulse className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none tracking-tight text-white">ASTHA</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Para Medical College</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering future healthcare professionals through quality education, practical training, and compassionate care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {["Home", "About Us", "Courses", "Admissions", "Campus", "Contact Us"].map((link) => (
                <li key={link}>
                  {link === "Admissions" ? (
                    <Link href="/apply" className="text-sm text-slate-400 hover:text-primary transition-colors">
                      {link}
                    </Link>
                  ) : (
                    <a href={link === "Home" ? "/" : `#${link.toLowerCase().replace(" ", "-")}`} className="text-sm text-slate-400 hover:text-primary transition-colors">
                      {link}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white font-semibold mb-4">Courses</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="#courses" className="text-sm text-slate-400 hover:text-primary transition-colors">
                  ANM (Auxiliary Nurse Midwife)
                </a>
              </li>
              <li>
                <a href="#courses" className="text-sm text-slate-400 hover:text-primary transition-colors">
                  B.Sc Nursing
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 98765 43210<br />+91 12345 67890</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>admissions@asthacollege.edu.in</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="leading-relaxed">Astha Campus, Medical College Road, Healthcare City, India 400001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2026 Astha Para Medical College. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
