import { useState } from "react";
import {
  Mail,
  Clock,
  PhoneCall,
  Search,
  Plus,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  isHighlighted?: boolean;
  subItems?: { label: string; href: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "मुख्य पृष्ठ", href: "#home" },
  {
    label: "आमच्याविषयी",
    href: "#about",
    hasDropdown: true,
    subItems: [
      { label: "ग्रामपंचायत परिचय", href: "#intro" },
      { label: "पदाधिकारी व सदस्य", href: "#members" },
      { label: "कर्मचारी वर्ग", href: "#staff" },
    ],
  },
  {
    label: "शासकीय योजना",
    href: "#govt-schemes",
    hasDropdown: true,
    subItems: [
      { label: "केंद्र शासन योजना", href: "#central-schemes" },
      { label: "राज्य शासन योजना", href: "#state-schemes" },
    ],
  },
  {
    label: "लाभार्थी योजना",
    href: "#beneficiary-schemes",
    hasDropdown: true,
    subItems: [
      { label: "घरकुल योजना", href: "#gharkul" },
      { label: "निवृत्तीवेतन योजना", href: "#pension" },
    ],
  },
  {
    label: "सोई सुविधा",
    href: "#facilities",
    hasDropdown: true,
    subItems: [
      { label: "पाणी पुरवठा", href: "#water" },
      { label: "दिवाबत्ती व स्वच्छता", href: "#sanitation" },
    ],
  },
  {
    label: "विभाग",
    href: "#departments",
    hasDropdown: true,
    subItems: [
      { label: "आरोग्य विभाग", href: "#health" },
      { label: "शिक्षण विभाग", href: "#education" },
    ],
  },
  {
    label: "दाखले",
    href: "#certificates",
    hasDropdown: true,
    subItems: [
      { label: "जन्म दाखला", href: "#birth-cert" },
      { label: "मृत्यू दाखला", href: "#death-cert" },
      { label: "विवाह नोंदणी दाखला", href: "#marriage-cert" },
      { label: "रहिवासी दाखला", href: "#residence-cert" },
    ],
  },
  { label: "माहितीचा अधिकार", href: "#rti" },
  {
    label: "हेल्पलाइन",
    href: "#helpline",
    hasDropdown: true,
    isHighlighted: true,
    subItems: [
      { label: "आपत्कालीन संपर्क", href: "#emergency" },
      { label: "पोलीस व रुग्णवाहिका", href: "#police-ambulance" },
    ],
  },
  { label: "संपर्क", href: "#contact" },
];

export default function HeaderNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(
    null
  );

  const toggleMobileDropdown = (label: string) => {
    setOpenMobileDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <header className="w-full bg-white shadow-sm font-sans">
      {/* Top Bar: Logos & Contact Info */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Left: Emblems & Grampanchayat Title */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Emblems Group (Replace src with your actual emblem/logo PNGs) */}
            <div className="flex items-center gap-2 shrink-0">
              <img
                src="/em.png"
                alt="सत्यमेव जयते"
                className="h-12 sm:h-14 w-auto object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <img
                src="/maharashtra.png"
                alt="महाराष्ट्र शासन"
                className="h-12 sm:h-16 w-auto object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <img
                src="/karanji-logo.png"
                alt="ग्रामपंचायत करंजी खुर्द लोगो"
                className="h-12 sm:h-14 w-auto object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>

            {/* Title Block */}
            <div className="leading-tight">
              <h1 className="text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight">
                ग्रामपंचायत करंजी खुर्द
              </h1>
              <p className="text-[11px] sm:text-sm font-semibold text-neutral-800 mt-0.5">
                ता. निफाड, जि. नाशिक |{" "}
                <span className="text-red-600">अधिकृत संकेतस्थळ</span>
              </p>
            </div>
          </div>

          {/* Right: Contact Details */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10">
            {/* Email */}
            <a
              href="mailto:grampanchayatkaranji1965@gmail.com"
              className="flex items-start gap-2.5 group"
            >
              <Mail className="w-6 h-6 text-neutral-800 mt-0.5 shrink-0 stroke-[1.75] group-hover:text-amber-600 transition-colors" />
              <div>
                <p className="text-sm font-bold text-neutral-900 leading-snug">
                  इमेल
                </p>
                <p className="text-xs sm:text-sm text-neutral-500 group-hover:text-neutral-800 transition-colors">
                  grampanchayatkaranji1965@gmail.com
                </p>
              </div>
            </a>

            {/* Office Hours */}
            <div className="flex items-start gap-2.5">
              <Clock className="w-6 h-6 text-neutral-800 mt-0.5 shrink-0 stroke-[1.75]" />
              <div>
                <p className="text-sm font-bold text-neutral-900 leading-snug">
                  कार्यालयीन वेळ
                </p>
                <p className="text-xs sm:text-sm text-neutral-500">
                  सकाळी १० ते सायंकाळी ६.००
                </p>
              </div>
            </div>

            {/* Phone Number */}
            <a
              href="tel:+919876543210"
              className="flex items-start gap-2.5 group"
            >
              <PhoneCall className="w-6 h-6 text-neutral-800 mt-0.5 shrink-0 stroke-[1.75] group-hover:text-amber-600 transition-colors" />
              <div>
                <p className="text-sm font-bold text-neutral-900 leading-snug">
                  दूरध्वनी क्रमांक
                </p>
                <p className="text-xs sm:text-sm text-neutral-500 group-hover:text-neutral-800 transition-colors">
                  +91 9876543210
                </p>
              </div>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden w-full justify-end border-t pt-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-neutral-800 hover:bg-neutral-100 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
              <span className="text-sm font-semibold">मेनू</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="border-t border-neutral-200 bg-white relative">
        <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="hidden md:flex items-center justify-between py-2.5 gap-4">
            {/* Navigation Links */}
            <ul className="flex flex-wrap items-center gap-x-5 lg:gap-x-7 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="relative group">
                  <a
                    href={item.href}
                    className={`inline-flex items-center gap-1 text-[16px] font-bold transition-colors py-1.5 ${
                      item.isHighlighted
                        ? "text-[#F39C12] hover:text-[#d68910]"
                        : "text-neutral-800 hover:text-[#F39C12]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <Plus className="w-3.5 h-3.5 text-[#E5B887] stroke-[2.5] group-hover:rotate-90 transition-transform duration-200" />
                    )}
                  </a>

                  {/* Desktop Hover Dropdown */}
                  {item.hasDropdown && item.subItems && (
                    <div className="absolute left-0 top-full pt-1 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <ul className="bg-white border border-neutral-200 rounded-lg shadow-lg py-1.5">
                        {item.subItems.map((sub) => (
                          <li key={sub.label}>
                            <a
                              href={sub.href}
                              className="block px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-amber-50 hover:text-[#F39C12] transition-colors"
                            >
                              {sub.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Right Actions: Search Icon & Complaint Button */}
            <div className="flex items-center gap-4 shrink-0">
              {/* Search Toggle */}
              <div className="relative flex items-center">
                {searchOpen && (
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="शोधा..."
                    autoFocus
                    className="w-44 lg:w-56 px-3 py-1.5 text-sm border border-neutral-300 rounded-md mr-2 focus:outline-none focus:border-[#231942]"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen((prev) => !prev)}
                  className="p-2 text-neutral-800 hover:text-[#F39C12] transition-colors"
                  aria-label="शोधा"
                >
                  <Search className="w-5 h-5 stroke-[2]" />
                </button>
              </div>

              {/* तक्रार नोंदवा CTA Button */}
              <a
                href="#register-complaint"
                className="bg-[#231942] hover:bg-[#181030] text-white text-sm font-bold px-6 py-3 rounded-lg shadow-sm transition-colors whitespace-nowrap"
              >
                तक्रार नोंदवा
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-200 px-4 pt-3 pb-5 space-y-3 shadow-lg">
            {/* Mobile Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="संकेतस्थळावर शोधा..."
                className="w-full pl-3 pr-10 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#231942]"
              />
              <Search className="w-4 h-4 text-neutral-500 absolute right-3 top-2.5" />
            </div>

            {/* Mobile Nav Links */}
            <ul className="divide-y divide-neutral-100">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="py-1.5">
                  {item.hasDropdown ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleMobileDropdown(item.label)}
                        className={`w-full flex items-center justify-between py-1.5 text-sm font-bold ${
                          item.isHighlighted
                            ? "text-[#F39C12]"
                            : "text-neutral-800"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            openMobileDropdown === item.label
                              ? "rotate-180"
                              : ""
                          }`}
                        />
                      </button>
                      {openMobileDropdown === item.label && item.subItems && (
                        <ul className="pl-4 mt-1 space-y-1 border-l-2 border-amber-300">
                          {item.subItems.map((sub) => (
                            <li key={sub.label}>
                              <a
                                href={sub.href}
                                className="block py-1 text-sm text-neutral-600 hover:text-[#F39C12]"
                              >
                                {sub.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className="block py-1.5 text-sm font-bold text-neutral-800 hover:text-[#F39C12]"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            {/* Mobile Contact Summary */}
            <div className="pt-2 border-t border-neutral-200 space-y-2 text-xs text-neutral-600">
              <p>
                <strong className="text-neutral-900">इमेल:</strong>{" "}
                grampanchayatkaranji1965@gmail.com
              </p>
              <p>
                <strong className="text-neutral-900">वेळ:</strong> सकाळी १० ते
                सायंकाळी ६.००
              </p>
              <p>
                <strong className="text-neutral-900">दूरध्वनी:</strong> +91
                9876543210
              </p>
            </div>

            {/* Mobile CTA */}
            <a
              href="#register-complaint"
              className="block w-full text-center bg-[#231942] text-white text-sm font-bold py-3 rounded-lg"
            >
              तक्रार नोंदवा
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}