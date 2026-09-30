import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

const PAGE_URL = '/privacy-policy';

export const metadata: Metadata = {
 title: 'Privacy Policy | SimranShri Rehabilitation Centre',
 description:
 'How SimranShri Rehabilitation Centre collects, uses, and protects personal and clinical information. Commitment to confidentiality for patients and families.',
 alternates: { canonical: `${SITE.url}${PAGE_URL}` },
 robots: { index: true, follow: false },
};

const breadcrumbs = [
 { name: 'Home', href: '/' },
 { name: 'Privacy Policy', href: PAGE_URL },
];

export default function Page() {
 return (
 <LegalPage title="Privacy Policy" lastUpdated="20 April 2026" breadcrumbs={breadcrumbs}>
 <p>
 SimranShri Rehabilitation Centre (&ldquo;SimranShri&rdquo;, &ldquo;we&rdquo;,
 &ldquo;our&rdquo;) is committed to protecting the privacy of patients, families, and
 visitors to our website. This Privacy Policy explains what information we collect, how we
 use it, who we share it with, and your rights over it.
 </p>

 <h2>Information we collect</h2>
 <p>We collect the following categories of information:</p>
 <ul>
 <li>
 <strong>Contact information</strong> — name, phone number, email address, and
 relationship to patient, submitted via our contact form or during a phone enquiry.
 </li>
 <li>
 <strong>Clinical information</strong> — substance-use history, withdrawal risk,
 co-occurring health conditions, psychiatric history, and family context, collected
 during the admission assessment.
 </li>
 <li>
 <strong>care records</strong> — all records generated during residential treatment,
 outpatient follow-up, and aftercare. Stored securely and retained in accordance with
 applicable Indian clinical-record retention requirements.
 </li>
 <li>
 <strong>Technical data</strong> — IP address, browser, device type, and pages visited.
 Used for rate limiting the contact form and aggregate analytics.
 </li>
 </ul>

 <h2>How we use your information</h2>
 <p>We use information for the following purposes only:</p>
 <ul>
 <li>To respond to your enquiry and arrange admission if clinically appropriate.</li>
 <li>To deliver structured support and coordinate care across the treatment phases.</li>
 <li>To communicate with primary family contacts during the patient&rsquo;s treatment.</li>
 <li>To issue invoices, receipts, and written documentation that the patient or family request.</li>
 <li>To comply with applicable legal, regulatory, and accreditation requirements.</li>
 </ul>

 <h2>Confidentiality</h2>
 <p>
 Patient and family information is handled with strict confidentiality. We do not share
 patient information with employers, other family members outside the primary contact,
 insurance providers, or any third party without the patient&rsquo;s explicit written
 consent — except where compelled by law (for example, court orders or mandatory reporting
 of specific clinical situations).
 </p>

 <h2>Data retention</h2>
 <p>
 care records are retained in accordance with applicable Indian clinical-record
 requirements. Contact-form submissions are retained for 24 months for continuity of care
 before being archived. You may request deletion of your contact details at any time by
 emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, subject to statutory
 retention obligations for care records.
 </p>

 <h2>Cookies and analytics</h2>
 <p>
 Our website uses only essential cookies required for core functionality. We do not use
 cross-site tracking cookies, third-party advertising cookies, or behavioural-profiling
 tools.
 </p>

 <h2>Third-party services</h2>
 <p>
 Our contact form transmits enquiries directly and securely to our clinical admissions
 inbox. Our map display uses Google Maps. These services process basic technical data
 (IP addresses, request logs) as part of standard web operation. We do not transfer any
 clinical or personal information to external marketing or advertising services.
 </p>

 <h2>Your rights</h2>
 <p>You have the right to:</p>
 <ul>
 <li>Request access to personal information we hold about you.</li>
 <li>Request correction of inaccurate information.</li>
 <li>Request deletion of non-clinical personal information (subject to legal retention obligations).</li>
 <li>Withdraw consent for specific non-essential uses at any time.</li>
 </ul>

 <h2>Contact us about privacy</h2>
 <p>
 For any privacy-related question or request, write to us at{' '}
 <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.
 </p>
 </LegalPage>
 );
}
