import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';

const footerLinks = {
 family: [
 { label: 'Home', href: '/' },
 { label: 'About', href: '/about' },
 { label: 'Admissions', href: '/admission-process' },
 { label: 'Facilities', href: '/facilities' },
 { label: 'Cost Guide', href: '/cost-of-rehab-india' },
 { label: 'Blog', href: '/blog' },
 { label: 'Contact', href: '/contact' },
 { label: 'Emergency Admission', href: '/emergency-admission' },
 ],
 treatment: [
 { label: 'Alcohol Treatment', href: '/alcohol-addiction-treatment' },
 { label: 'Drug Treatment', href: '/drug-addiction-treatment' },
 { label: 'withdrawal monitoring', href: '/detox-program-india' },
 { label: 'Withdrawal Care', href: '/withdrawal-management' },
 { label: 'Inpatient Rehab', href: '/inpatient-rehabilitation' },
 { label: 'Counselling', href: '/de-addiction-counselling' },
 { label: 'Family Therapy', href: '/family-therapy-addiction-india' },
 { label: 'Aftercare', href: '/relapse-prevention-aftercare-india' },
 ],
 substance: [
 { label: 'Heroin & Smack', href: '/heroin-smack-addiction-treatment' },
 { label: 'Opioid Support', href: '/opioid-addiction-treatment' },
 { label: 'Cocaine Support', href: '/cocaine-addiction-treatment' },
 { label: 'Prescription Drugs', href: '/prescription-drug-addiction' },
 { label: 'Poly-Substance', href: '/poly-substance-addiction' },
 { label: 'Tobacco & Nicotine', href: '/tobacco-addiction-treatment' },
 { label: 'Nasha Mukti Noida', href: '/nasha-mukti-kendra-noida' },
 { label: 'Nasha Mukti NCR', href: '/nasha-mukti-kendra-delhi-ncr' },
 ],
 resources: [
 { label: 'Signs of Addiction', href: '/signs-of-addiction' },
 { label: 'Alcohol Withdrawal', href: '/alcohol-withdrawal' },
 { label: 'Drug Withdrawal', href: '/drug-withdrawal' },
 { label: 'The Detox Process', href: '/detox-process' },
 { label: '12-Step Program', href: '/12-step-program' },
 { label: 'CSR & Outreach', href: '/csr' },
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

export function Footer() {
 return (
 <footer className="bg-ink text-white">
 <div className="max-w-container mx-auto px-5 md:px-6 py-16">
 <div className="grid grid-cols-2 md:grid-cols-7 gap-8 lg:gap-10 mb-12">
 <div className="col-span-2 md:col-span-2">
 <Link href="/" aria-label="SimranShri Rehabilitation Centre — home" className="inline-block mb-5">
 <Image
 src="/logo-dark-bg.png"
 alt="SimranShri Rehabilitation Centre"
 width={290}
 height={120}
 className="h-12 w-auto"
 />
 </Link>
 <address className="not-italic text-sm text-muted leading-relaxed">
 {SITE.address.street}
 <br />
 {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
 <br />
 <br />
 <a href={`tel:${SITE.phoneRaw}`} className="hover:text-white transition-colors">
 {SITE.phone}
 </a>
 <br />
 <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">
 {SITE.email}
 </a>
 </address>
 </div>

 <FooterColumn title="Treatment Programs" items={footerLinks.treatment} />
 <FooterColumn title="Substance Support" items={footerLinks.substance} />
 <FooterColumn title="Family Resources" items={footerLinks.resources} />
 <FooterColumn title="Locations" items={footerLinks.cities} />
 <FooterColumn title="Quick Links" items={footerLinks.family} />
 </div>

 <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-muted">
 <div>
 © 2026 SimranShri Rehabilitation Centre. Government approved centre.
 </div>
 <div className="flex gap-6">
 <Link href="/privacy-policy" className="hover:text-white transition-colors">
 Privacy Policy
 </Link>
 <Link href="/terms" className="hover:text-white transition-colors">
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
 <Link href={item.href} className="text-sm text-muted hover:text-white transition-colors">
 {item.label}
 </Link>
 </li>
 ))}
 </ul>
 </div>
 );
}
