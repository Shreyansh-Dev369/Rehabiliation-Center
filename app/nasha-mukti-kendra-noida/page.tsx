import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/service/ServicePageTemplate';
import { nashaMuktiService as service } from '@/lib/services/nasha-mukti-kendra';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
 title: service.title,
 description: service.metaDescription,
 keywords: service.keywords,
 alternates: { canonical: `${SITE.url}/${service.slug}` },
};

export default function Page() {
 return <ServicePageTemplate service={service} />;
}
