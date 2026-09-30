import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

const PAGE_URL = '/terms';

export const metadata: Metadata = {
 title: 'Terms of Use | SimranShri Rehabilitation Centre',
 description:
 'Terms of use for the SimranShri Rehabilitation Centre website. Clinical information on this site is educational only, not a substitute for clinical assessment.',
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
 robots: { index: true, follow: false },
};

const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'Terms of Use', href: PAGE_URL },
];

export default function Page() {
 return (
 <LegalPage title="Terms of Use" lastUpdated="20 April 2026" breadcrumbs={breadcrumbs}>
 <p>
 These Terms of Use govern your use of the SimranShri Rehabilitation Centre website
 (&ldquo;the Site&rdquo;) operated by SimranShri Rehabilitation Centre. By accessing or
 using the Site, you agree to these terms.
 </p>

 <h2>Informational purpose</h2>
 <p>
 Content published on the Site is intended for general informational and educational
 purposes for families and patients considering addiction treatment. It is not a
 substitute for professional clinical assessment, diagnosis, or treatment. Decisions about
 addiction care should be made in consultation with a qualified clinician — ideally
 through a direct admissions call with our team.
 </p>

 <h2>No doctor-patient relationship</h2>
 <p>
 Reading content on this Site, submitting a contact form, or speaking with our admissions
 counsellors during an enquiry call does not establish a formal doctor-patient
 relationship. A clinical relationship is established only upon formal admission assessment
 by a qualified member of our clinical team.
 </p>

 <h2>Accuracy of information</h2>
 <p>
 We make every effort to keep clinical and clinical information on the Site accurate and
 up to date. However, addiction counselling and rehabilitation evolves, and individual patient circumstances vary
 substantially. We do not warrant that any information on the Site is applicable to a
 specific patient&rsquo;s situation.
 </p>

 <h2>Pricing &amp; availability</h2>
 <p>
 Any references to programme duration, inclusion scope, or service availability are
 general guidance. Specific clinical recommendations and individualised care plans are
 produced only after the admission assessment.
 </p>

 <h2>Third-party links</h2>
 <p>
 The Site contains links to third-party resources such as AA and NA meeting listings,
 external hospitals, and Indian government-health-department references. We do not control
 these resources and are not responsible for their content, availability, or privacy
 practices.
 </p>

 <h2>Intellectual property</h2>
 <p>
 All content on the Site — including copy, images, clinical frameworks, and design — is
 the property of SimranShri Rehabilitation Centre unless otherwise credited. Stock
 photography on the Site is Approved from Pexels. Content may not be reproduced
 commercially without written permission.
 </p>

 <h2>Limitation of liability</h2>
 <p>
 To the fullest extent permitted by applicable law, SimranShri Rehabilitation Centre shall
 not be liable for any indirect, incidental, or consequential damages arising from the use
 of this Site or reliance on information published on it. Emergency situations should
 always involve direct phone contact with our admissions team or local emergency clinical
 services.
 </p>

 <h2>Governing law</h2>
 <p>
 These Terms are governed by the laws of India. Any dispute arising out of these Terms or
 the use of this Site is subject to the exclusive jurisdiction of the courts at Noida,
 Uttar Pradesh.
 </p>

 <h2>Contact us about these Terms</h2>
 <p>
 For any question about these Terms, write to us at{' '}
 <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.
 </p>
 </LegalPage>
 );
}
