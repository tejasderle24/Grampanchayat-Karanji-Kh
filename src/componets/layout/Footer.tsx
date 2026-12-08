import { Link } from "react-router-dom";
import { PhoneCall, Mail, MapPin, ChevronUp } from "lucide-react";

interface FooterLink {
  label: string;
  to: string;
}

const IMPORTANT_LINKS: FooterLink[] = [
  { label: "आमच्याबद्दल", to: "/about" },
  { label: "अधिकारी/पदाधिकारी", to: "/officers" },
  { label: "कार्यकारी मंडळ व समित्या", to: "/committees" },
  { label: "फोटो गॅलरी", to: "/gallery" },
];

const CERTIFICATES_LINKS: FooterLink[] = [
  { label: "जन्म प्रमाणपत्र", to: "/certificates/birth" },
  { label: "मृत्यू प्रमाणपत्र", to: "/certificates/death" },
  { label: "विवाह प्रमाणपत्र", to: "/certificates/marriage" },
  { label: "व्यवसाय परवाना", to: "/certificates/business-license" },
  { label: "मालमत्ता प्रमाणपत्र", to: "/certificates/property" },
  { label: "बांधकाम परवानगी", to: "/certificates/construction" },
];

const FACILITIES_LINKS: FooterLink[] = [
  { label: "कर भरणा", to: "/facilities/tax-payment" },
  { label: "स्वयंघोषणापत्रे", to: "/facilities/self-declarations" },
  { label: "जनसुविधा महत्त्वाच्या लिंक", to: "/facilities/public-links" },
  { label: "तक्रार विभाग", to: "/complaint" },
  { label: "हेल्पलाईन", to: "/helpline" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#2B184A] text-white overflow-hidden font-sans">
      {/* Subtle Decorative Tricolor Ribbon / Wave Background */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-15"
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-60 -20 C 120 180, -40 420, 260 470 C 560 520, 720 350, 920 640"
          stroke="#FF9933"
          strokeWidth="36"
          strokeLinecap="round"
        />
        <path
          d="M-30 -20 C 150 180, -10 455, 290 505 C 590 555, 750 385, 950 675"
          stroke="#FFFFFF"
          strokeWidth="36"
          strokeLinecap="round"
        />
        <path
          d="M0 -20 C 180 180, 20 490, 320 540 C 620 590, 780 420, 980 710"
          stroke="#138808"
          strokeWidth="36"
          strokeLinecap="round"
        />
      </svg>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-10">
        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: महत्त्वाच्या लिंक */}
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">
              महत्त्वाच्या लिंक
            </h3>
            <div className="w-7 h-0.5 bg-purple-600/70 mt-3 mb-5" />
            <ul className="space-y-3 text-sm text-gray-200">
              {IMPORTANT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: दाखले */}
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">
              दाखले
            </h3>
            <div className="w-7 h-0.5 bg-purple-600/70 mt-3 mb-5" />
            <ul className="space-y-3 text-sm text-gray-200">
              {CERTIFICATES_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: सोई सुविधा */}
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">
              सोई सुविधा
            </h3>
            <div className="w-7 h-0.5 bg-purple-600/70 mt-3 mb-5" />
            <ul className="space-y-3 text-sm text-gray-200">
              {FACILITIES_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: संपर्क */}
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">
              संपर्क
            </h3>
            <div className="w-7 h-0.5 bg-purple-600/70 mt-3 mb-5" />
            <ul className="space-y-5 text-sm">
              {/* Phone */}
              <li className="flex items-start gap-3">
                <PhoneCall className="w-5 h-5 text-gray-300 mt-0.5 shrink-0 stroke-[1.75]" />
                <div>
                  <p className="font-bold text-white">
                    दूरध्वनी <span className="ml-2">(ग्रामपंचायत)</span>
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="text-gray-300 hover:text-amber-400 transition-colors block mt-0.5"
                  >
                    +91 9876543210
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-300 mt-0.5 shrink-0 stroke-[1.75]" />
                <div>
                  <p className="font-bold text-white">इमेल</p>
                  <a
                    href="mailto:grampanchayatkaranji1965@gmail.com"
                    className="text-gray-300 hover:text-amber-400 transition-colors break-all block mt-0.5"
                  >
                    grampanchayatkaranji1965@gmail.com
                  </a>
                </div>
              </li>

              {/* Address */}
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-300 mt-0.5 shrink-0 stroke-[1.75]" />
                <div>
                  <p className="font-bold text-white">पत्ता</p>
                  <p className="text-gray-300 leading-relaxed mt-0.5">
                    करंजी खुर्द, तालुका - निफाड, जिल्हा - नाशिक
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider Line */}
        <hr className="border-t border-white/15 mt-14 mb-8" />

        {/* Bottom Bar: Legal Links & Branding */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left/Center Legal Links */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs sm:text-sm text-gray-200 md:pl-16">
            <Link
              to="/terms"
              className="hover:text-amber-400 transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span className="text-white/40">|</span>
            <Link
              to="/privacy-policy"
              className="hover:text-amber-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/40">|</span>
            <Link
              to="/disclaimer"
              className="hover:text-amber-400 transition-colors"
            >
              Disclaimer
            </Link>
          </div>

          {/* Right: Emblems & Grampanchayat White Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <img
                src="/em.png"
                alt="सत्यमेव जयते"
                className="h-11 sm:h-12 w-auto object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <img
                src="/maharashtra.png"
                alt="महाराष्ट्र शासन"
                className="h-11 sm:h-12 w-auto object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <img
                src="/karanji-logo.png"
                alt="ग्रामपंचायत करंजी खुर्द"
                className="h-11 sm:h-12 w-auto object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>

            <div className="leading-tight">
              <p className="text-xl sm:text-xl font-extrabold text-white tracking-tight">
                ग्रामपंचायत
              </p>
              <p className="text-xl sm:text-xl font-extrabold text-white tracking-tight -mt-1">
                करंजी खुर्द
              </p>
              <p className="text-[10px] sm:text-[10px] font-medium text-gray-200 mt-0.5">
                ता. निफाड, जि. नाशिक |{" "}
                <span className="text-red-500 font-semibold">
                  अधिकृत संकेतस्थळ
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Right Scroll to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="वर जा"
        className="fixed bottom-5 right-5 z-40 w-10 h-10 rounded-md bg-[#111827] hover:bg-[#1f2937] text-white flex items-center justify-center shadow-lg border border-white/10 transition-transform hover:-translate-y-0.5 cursor-pointer"
      >
        <ChevronUp className="w-5 h-5 stroke-[2.5]" />
      </button>
    </footer>
  );
}