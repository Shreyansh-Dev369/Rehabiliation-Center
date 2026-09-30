import { FAQSchema, BreadcrumbSchema, MedicalServiceSchema } from '@/components/SchemaOrg';
import { ServiceHero } from './ServiceHero';
import { ServiceAtAGlance } from './ServiceAtAGlance';
import { ServiceDefinition } from './ServiceDefinition';
import { ServiceSigns } from './ServiceSigns';
import { ServiceWhoFor } from './ServiceWhoFor';
import { ServicePathway } from './ServicePathway';
import { ServiceMethods } from './ServiceMethods';
import { ServiceWhyUs } from './ServiceWhyUs';
import { ServiceOutcomes } from './ServiceOutcomes';
import { ServiceFAQ } from './ServiceFAQ';
import { ServiceRelated } from './ServiceRelated';
import { ServiceFinalCTA } from './ServiceFinalCTA';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServicePageTemplate({ service }: Props) {
 const breadcrumbItems = [
 { name: 'Home', href: '/' },
 { name: 'Treatment', href: '/treatment' },
 { name: service.hero.eyebrow, href: `/${service.slug}` },
 ];

 return (
 <>
 <FAQSchema questions={service.faqs} />
 <BreadcrumbSchema items={breadcrumbItems} />
 <MedicalServiceSchema
 name={service.hero.eyebrow}
 description={service.metaDescription}
 url={`/${service.slug}`}
 />

 <ServiceHero service={service} />
 <ServiceAtAGlance service={service} />
 <ServiceDefinition service={service} />
 <ServiceSigns service={service} />
 <ServiceWhoFor service={service} />
 <ServicePathway service={service} />
 <ServiceMethods service={service} />
 <ServiceWhyUs service={service} />
 <ServiceOutcomes service={service} />
 <ServiceFAQ service={service} />
 <ServiceRelated service={service} />
 <ServiceFinalCTA service={service} />
 </>
 );
}
