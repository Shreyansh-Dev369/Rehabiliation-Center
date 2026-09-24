import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import {
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

const footerLinks = {
  family: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Admissions', href: '/admission-process' },
    { label: 'Facilities', href: '/facilities' },
    { label: 'Cost Guide', href: '/cost-of-rehab-india' },
    { label: 'Blog & Insights', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Emergency Admission', href: '/emergency-admission' },
  ],
  treatment: [
    { label: 'Alcohol Treatment', href: '/alcohol-addiction-treatment' },
    { label: 'Drug Treatment', href: '/drug-addiction-treatment' },
    { label: 'Withdrawal Monitoring', href: '/detox-program-india' },
    { label: 'Withdrawal Care', href: '/withdrawal-management' },
    { label: 'Inpatient Rehab', href: '/inpatient-rehabilitation' },
    { label: 'De-Addiction Counselling', href: '/de-addiction-counselling' },
    { label: 'Family Therapy', href: '/family-therapy-addiction-india' },
    { label: 'Aftercare Program', href: '/relapse-prevention-aftercare-india' },
  ],
  substance: [
    { label: 'Heroin & Smack Support', href: '/heroin-smack-addiction-treatment' },
    { label: 'Opioid De-Addiction', href: '/opioid-addiction-treatment' },
    { label: 'Cocaine Rehabilitation', href: '/cocaine-addiction-treatment' },
    { label: 'Prescription Drugs', href: '/prescription-drug-addiction' },
    { label: 'Poly-Substance Support', href: '/poly-substance-addiction' },
    { label: 'Tobacco & Nicotine', href: '/tobacco-addiction-treatment' },
    { label: 'Nasha Mukti Kendra Noida', href: '/nasha-mukti-kendra-noida' },
    { label: 'Nasha Mukti Kendra Delhi NCR', href: '/nasha-mukti-kendra-delhi-ncr' },
  ],
  resources: [
    { label: 'Signs of Addiction', href: '/signs-of-addiction' },
    { label: 'Alcohol Withdrawal Guide', href: '/alcohol-withdrawal' },
    { label: 'Drug Withdrawal Guide', href: '/drug-withdrawal' },
    { label: 'The Detox Process', href: '/detox-process' },
    { label: '12-Step Recovery Model', href: '/12-step-program' },
    { label: 'CSR & Outreach Program', href: '/csr' },
  ],
  cities: [
    { label: 'All Locations', href: '/locations' },
    { label: 'Rehab Centre Delhi', href: '/rehab-centre-delhi' },
    { label: 'Rehab Centre Noida', href: '/rehab-centre-noida' },
    { label: 'Rehab Centre Ghaziabad', href: '/rehab-centre-ghaziabad' },
    { label: 'Rehab Centre Faridabad', href: '/rehab-centre-faridabad' },
    { label: 'Rehab Centre Gurugram', href: '/rehab-centre-gurugram' },
    { label: 'Rehab Centre Agra', href: '/rehab-centre-agra' },
    { label: 'Rehab Centre Chandigarh', href: '/rehab-centre-chandigarh' },
    { label: 'Rehab Centre Meerut', href: '/rehab-centre-meerut' },
    { label: 'Rehab Centre Lucknow', href: '/rehab-centre-lucknow' },
    { label: 'Rehab Centre Jaipur', href: '/rehab-centre-jaipur' },
    { label: 'Rehab Centre Kanpur', href: '/rehab-centre-kanpur' },
  ],
};

const socialMediaLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/simranshri_india/',
    ariaLabel: 'Follow SimranShri Rehabilitation Centre on Instagram (opens in a new tab)',
    icon: Instagram,
    hoverColor: 'hover:bg-[#E4405F] hover:border-[#E4405F] hover:shadow-[0_0_16px_rgba(228,64,95,0.4)]',
  },
  {
    name: 'LinkedIn',
    href: 'https://in.linkedin.com/company/simranshri',
    ariaLabel: 'Connect with SimranShri Rehabilitation Centre on LinkedIn (opens in a new tab)',
    icon: Linkedin,
    hoverColor: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:shadow-[0_0_16px_rgba(10,102,194,0.4)]',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/simranshriindia/',
    ariaLabel: 'Visit SimranShri Rehabilitation Centre on Facebook (opens in a new tab)',
    icon: Facebook,
    hoverColor: 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:shadow-[0_0_16px_rgba(24,119,242,0.4)]',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@simranshrirehabilitationce6299',
    ariaLabel: 'Subscribe to SimranShri Rehabilitation Centre on YouTube (opens in a new tab)',
    icon: Youtube,
    hoverColor: 'hover:bg-[#FF0000] hover:border-[#FF0000] hover:shadow-[0_0_16px_rgba(255,0,0,0.4)]',
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white relative overflow-hidden border-t border-white/10">
      {/* Decorative subtle brand color accent top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-teal/40 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-container mx-auto px-5 md:px-6 pt-14 pb-12">
        {/* Top brand header & social connect bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          {/* Brand Identity & Mission */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              aria-label="SimranShri Rehabilitation Centre — home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-teal rounded-lg"
            >
              <Image
                src="/logo-dark-bg.png"
                alt="SimranShri Rehabilitation Centre"
                width={290}
                height={120}
                className="h-11 md:h-12 w-auto"
              />
            </Link>

            <p className="text-sm text-white/75 leading-relaxed max-w-lg">
              Government-approved de-addiction and rehabilitation centre committed to evidence-based recovery, mental health care, and compassionate family support in Noida and Delhi NCR.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-teal-sage font-medium">
              <ShieldCheck className="w-4 h-4 text-teal-sage shrink-0" strokeWidth={2} />
              <span>Government Approved Rehab Facility</span>
            </div>
          </div>

          {/* Contact Details & 24/7 Helpline */}
          <div className="lg:col-span-4 space-y-3.5 text-sm text-white/80">
            <div className="font-mono text-xs uppercase tracking-wider text-white/60 mb-2">
              Contact & Location
            </div>

            <address className="not-italic space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-sage shrink-0 mt-0.5" strokeWidth={2} />
                <span className="leading-snug">
                  {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-sage shrink-0" strokeWidth={2} />
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-teal rounded"
                >
                  {SITE.phone} <span className="text-xs text-teal-sage font-medium">(24/7 Helpline)</span>
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-sage shrink-0" strokeWidth={2} />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-teal rounded"
                >
                  {SITE.email}
                </a>
              </div>
            </address>

            <div>
              <a
                href={SITE.gmbShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View SimranShri Rehabilitation Centre location on Google Maps (opens in a new tab)"
                className="inline-flex items-center gap-1.5 text-xs text-teal-sage hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-teal rounded"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3 h-3" strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Official Social Media Area */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-white/60">
              Official Social Media
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Connect with our official profiles for daily recovery insights, educational guidance, and program updates.
            </p>

            <div className="flex items-center gap-2.5 pt-1 flex-wrap">
              {socialMediaLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className={`min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/5 border border-white/10 text-white/80 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-teal focus-visible:outline-offset-2 ${social.hoverColor}`}
                  >
                    <Icon className="w-5 h-5 shrink-0" strokeWidth={1.75} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Navigation Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-10">
          <FooterColumn title="Treatment Programs" items={footerLinks.treatment} />
          <FooterColumn title="Substance Support" items={footerLinks.substance} />
          <FooterColumn title="Family Resources" items={footerLinks.resources} />
          <FooterColumn title="Locations" items={footerLinks.cities} />
          <FooterColumn title="Quick Links" items={footerLinks.family} />
        </div>

        {/* Bottom copyright & legal terms bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div>
            © {new Date().getFullYear()} SimranShri Rehabilitation Centre. All rights reserved. Government approved centre.
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-teal rounded"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-teal rounded"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="font-mono text-xs uppercase tracking-wider text-white/60 mb-4">{title}</div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-sm text-muted hover:text-white transition-colors block focus-visible:outline-2 focus-visible:outline-teal rounded"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
