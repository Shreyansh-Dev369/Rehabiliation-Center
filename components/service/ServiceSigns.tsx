import { FadeIn } from '@/components/ui/pulse-section';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServiceSigns({ service }: Props) {
 const { heading, intro, categories } = service.signs;

 return (
 <section className="bg-snow py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 {/* Intro block — centered for contrast with Section 3's 4/8 split */}
 <div className="max-w-2xl mb-14 md:mb-20">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 02 — Recognising the signs
 </div>
 <h2 className="font-display text-[36px] md:text-[48px] leading-[1.05] text-ink mb-5">
 {heading}
 </h2>
 <p className="text-[17px] md:text-[18px] leading-[1.6] text-body">{intro}</p>
 </FadeIn>
 </div>

 {/* Three category panels */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
 {categories.map((cat, i) => (
 <FadeIn key={cat.label} delay={i * 0.08}>
 <article className="group h-full flex flex-col rounded-card bg-white border border-border-light p-7 md:p-8 shadow-[0_2px_12px_rgba(17,17,17,0.03)] hover:shadow-[0_14px_36px_rgba(200, 78, 133,0.08)] hover:border-teal/30 transition-all">
 {/* Category number + label — min height keeps card headers aligned regardless of label length */}
 <div className="flex items-baseline gap-3 mb-6 pb-5 border-b border-border-light min-h-[60px]">
 <span className="font-display text-4xl text-teal leading-none">
 {String(i + 1).padStart(2, '0')}
 </span>
 <h3 className="font-display text-xl text-ink leading-tight">{cat.label}</h3>
 </div>

 {/* Items list */}
 <ul className="space-y-4 flex-1">
 {cat.items.map((item) => (
 <li key={item} className="flex gap-3 text-[15px] text-body leading-relaxed">
 <span
 aria-hidden
 className="shrink-0 mt-[0.55rem] w-1.5 h-1.5 rounded-full bg-teal"
 />
 <span>{item}</span>
 </li>
 ))}
 </ul>
 </article>
 </FadeIn>
 ))}
 </div>

 {/* Anchor note — reinforces the signal to act */}
 <FadeIn delay={0.3}>
 <div className="mt-14 md:mt-16 max-w-2xl">
 <p className="text-[15px] text-muted leading-relaxed italic">
 One or two patterns in isolation can be dismissed. Three or more, consistently, warrant a
 clinical conversation.
 </p>
 </div>
 </FadeIn>
 </div>
 </section>
 );
}
