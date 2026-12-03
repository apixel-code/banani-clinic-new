import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Globe, Facebook, Youtube, MessageCircle, CalendarCheck } from 'lucide-react';
import {
  locations,
  telHref,
  websiteLabel,
  CLINIC_NAME,
  CLINIC_TAGLINE,
} from '../data/locations';
import { FACEBOOK_PAGE_URL, YOUTUBE_CHANNEL_URL } from '../data/social';

const socialLinks = [
  { label: 'Facebook', href: FACEBOOK_PAGE_URL, Icon: Facebook },
  { label: 'YouTube', href: YOUTUBE_CHANNEL_URL, Icon: Youtube },
];

const quickLinks: [string, string][] = [
  ['About Us', '/about'],
  ['Our Services', '/services'],
  ['Doctor Profile', '/doctor/aslam-al-mehdi'],
  ['Gallery', '/gallery'],
  ['Blog', '/blog'],
  ['Locations', '/locations'],
  ['Book Appointment', '/book'],
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1A3A5C', color: 'white' }}>
      <div className="container-custom py-12 md:py-16">
        {/* Brand + Quick Links + Get in touch */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 md:mb-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex-shrink-0">
                <img src="/logo.jpeg" alt="Banani Clinic logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-bold text-sm text-white leading-tight">{CLINIC_NAME}</div>
                <div className="font-bold text-sm text-white leading-tight">{CLINIC_TAGLINE}</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-5 max-w-md" style={{ color: '#bfdbfe' }}>
              Dhaka's most trusted oral & maxillofacial surgery clinic.
              International-grade care, local heart.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#2B7CC1')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map(([label, path]) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-sm flex items-center gap-1.5 hover:text-white transition-colors"
                    style={{ color: '#bfdbfe' }}
                  >
                    <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: '#5BA5FF' }} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Get in Touch</h3>
            <p className="text-sm leading-relaxed mb-4 max-w-xs" style={{ color: '#bfdbfe' }}>
              Questions about treatment? Call us, message on WhatsApp, or book online.
            </p>
            <a
              href={telHref('01711780957')}
              className="mb-5 inline-flex items-center gap-2 text-base font-semibold text-white hover:text-[#FF8B60] transition-colors"
            >
              <Phone size={16} style={{ color: '#5BA5FF' }} /> 01711-780957
            </a>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/book"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#FF6B35] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E05520]"
              >
                <CalendarCheck size={16} /> Book Appointment
              </Link>
              <a
                href="https://wa.me/8801711780957?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20treatment."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <MessageCircle size={16} style={{ color: '#25D366' }} /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Locations */}
        <div className="pt-8 border-t" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <h3 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Our Locations</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((loc) => (
              <div key={loc.name}>
                <h4 className="font-bold text-white text-sm mb-3">{loc.name}</h4>
                <div className="space-y-2.5">
                  <div className="flex gap-2.5 text-sm" style={{ color: '#bfdbfe' }}>
                    <MapPin size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#5BA5FF' }} />
                    <span>{loc.address}</span>
                  </div>
                  <div className="flex gap-2.5 text-sm" style={{ color: '#bfdbfe' }}>
                    <Clock size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#5BA5FF' }} />
                    <span>Visiting Hours: {loc.hours}</span>
                  </div>
                  <div className="flex gap-2.5 text-sm" style={{ color: '#bfdbfe' }}>
                    <Phone size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#5BA5FF' }} />
                    <div>
                      {loc.phones.map((p) => (
                        <a key={p} href={telHref(p)} className="block hover:text-white transition-colors">
                          {p}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2.5 text-sm" style={{ color: '#bfdbfe' }}>
                    <Globe size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#5BA5FF' }} />
                    <a href={loc.website} target="_blank" rel="noopener noreferrer" className="break-all hover:text-white transition-colors">
                      {websiteLabel(loc.website)}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
        <div
          className="container-custom py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-center sm:text-left"
          style={{ color: '#93c5fd' }}
        >
          <span>
            © {new Date().getFullYear()} {CLINIC_NAME}. All rights reserved.
          </span>
          <span>
            Developed by{' '}
            <a
              href="https://www.apixel.net"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:underline"
            >
              Apixel
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
