import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone, SlidersHorizontal } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { AssetGuideModal } from './AssetGuideModal';

export function Footer() {
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#080808] border-t border-[#242424] pt-16 pb-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#242424]">
            {/* Brand */}
            <div className="md:col-span-5 space-y-5">
              <div className="space-y-3">
                <img
                  src={siteConfig.media.logoWhiteSrc}
                  alt="Antidote Entertainment"
                  className="h-24 sm:h-28 w-auto object-contain"
                />
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946] mt-1">
                  WE ARE THE CURE FOR YOUR PARTY ILLNESS.
                </p>
              </div>
              <p className="text-sm text-[#858585] max-w-md leading-relaxed">
                Creative event management, music festivals, Holi &amp; Garba productions, campus
                experiences, nightlife IPs, and brand activations rooted in Pune, Maharashtra.
              </p>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#242424] bg-[#151515] hover:border-[#E63946] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F2EC] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#E63946]" />
                {siteConfig.instagramHandle}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#858585]">
                EXPLORE
              </p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Experiences', to: '/experiences' },
                  { label: 'Our Work', to: '/work' },
                  { label: 'Partnerships', to: '/partnerships' },
                  { label: 'Join Our Team', to: '/join' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#F5F2EC]/80 hover:text-[#E63946] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-4 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#858585]">
                CONNECT · PUNE
              </p>
              <ul className="space-y-3 text-sm text-[#858585]">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
                  <span>{siteConfig.city}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
                  <div>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-[#F5F2EC] hover:text-[#E63946] transition-colors break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                    className="hover:text-[#E63946] transition-colors"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#858585]">
            <p>&copy; {new Date().getFullYear()} ANTIDOTE ENTERTAINMENT. ALL RIGHTS RESERVED.</p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-[#858585] hover:text-[#E63946] transition-colors uppercase tracking-[0.14em] cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Owner Asset &amp; Config Guide
              </button>
              <p className="uppercase tracking-[0.14em]">PUNE · MAHARASHTRA · INDIA</p>
            </div>
          </div>
        </div>
      </footer>

      <AssetGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </>
  );
}
