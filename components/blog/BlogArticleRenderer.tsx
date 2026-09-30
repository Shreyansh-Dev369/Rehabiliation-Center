import type { BlogArticle, BlogBlock } from '@/lib/blog/types';

type Props = { body: BlogBlock[] };

export function BlogArticleRenderer({ body }: Props) {
 return (
 <div className="space-y-6">
 {body.map((block, i) => renderBlock(block, i))}
 </div>
 );
}

function renderBlock(block: BlogBlock, i: number) {
 switch (block.type) {
 case 'p': {
 // Drop-cap on the very first paragraph
 if (i === 0) {
 const first = block.text.charAt(0);
 const rest = block.text.slice(1);
 return (
 <p key={i} className="text-[19px] md:text-[20px] leading-[1.75] text-body">
 <span className="float-left font-display text-[72px] md:text-[84px] leading-[0.85] text-teal mr-3 mt-1">
 {first}
 </span>
 {rest}
 </p>
 );
 }
 return (
 <p key={i} className="text-[17px] md:text-[18px] leading-[1.75] text-body">
 {block.text}
 </p>
 );
 }
 case 'h2': {
 return (
 <h2
 key={i}
 id={block.id}
 className="font-display text-[28px] md:text-[34px] leading-[1.15] text-ink mt-14 mb-4 scroll-mt-28"
 >
 {block.text}
 </h2>
 );
 }
 case 'h3': {
 return (
 <h3 key={i} className="font-display text-[20px] md:text-[22px] leading-[1.25] text-ink mt-8 mb-2">
 {block.text}
 </h3>
 );
 }
 case 'ul': {
 return (
 <ul key={i} className="space-y-3 pl-6 list-disc marker:text-teal text-[16.5px] leading-[1.7] text-body">
 {block.items.map((item) => (
 <li key={item} className="pl-1">
 {item}
 </li>
 ))}
 </ul>
 );
 }
 case 'ol': {
 return (
 <ol key={i} className="space-y-3 pl-6 list-decimal marker:text-teal text-[16.5px] leading-[1.7] text-body">
 {block.items.map((item) => (
 <li key={item} className="pl-1">
 {item}
 </li>
 ))}
 </ol>
 );
 }
 case 'quote': {
 return (
 <blockquote key={i} className="my-10 pl-6 border-l-2 border-teal">
 <p className="font-display text-[22px] md:text-[26px] leading-[1.35] text-ink">
 {block.text}
 </p>
 </blockquote>
 );
 }
 case 'callout': {
 const variant = block.variant ?? 'teal';
 const styles =
 variant === 'warn'
 ? 'bg-emergency/5 border-emergency/30': variant === 'info'
 ? 'bg-snow border-border-cool': 'bg-teal-muted/50 border-teal/20';
 const labelColor =
 variant === 'warn' ? 'text-emergency': variant === 'info' ? 'text-muted': 'text-teal';
 return (
 <div key={i} className={`my-10 rounded-card border p-6 md:p-7 ${styles}`}>
 <div
 className={`font-mono text-[10px] uppercase tracking-widest mb-2 ${labelColor}`}
 >
 {block.title}
 </div>
 <p className="text-[15.5px] leading-[1.65] text-body">{block.body}</p>
 </div>
 );
 }
 case 'link': {
 return (
 <p key={i}>
 <a
 href={block.href}
 className="inline-flex items-center gap-2 text-teal font-medium hover:underline"
 >
 {block.text} →
 </a>
 </p>
 );
 }
 default:
 return null;
 }
}

type TocProps = { toc: BlogArticle['toc'] };

export function BlogTOC({ toc }: TocProps) {
 if (toc.length === 0) return null;
 return (
 <nav
 aria-label="In this article"
 className="rounded-card border border-border-light bg-white p-6 md:p-7"
 >
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-4">
 In this article
 </div>
 <ol className="space-y-2.5">
 {toc.map((item, i) => (
 <li key={item.id} className="flex gap-3 text-[14px] leading-snug">
 <span className="font-mono text-[11px] text-muted pt-[3px] shrink-0 tabular-nums">
 {String(i + 1).padStart(2, '0')}
 </span>
 <a
 href={`#${item.id}`}
 className="text-body hover:text-teal transition-colors underline-offset-2 hover:underline"
 >
 {item.text}
 </a>
 </li>
 ))}
 </ol>
 </nav>
 );
}
