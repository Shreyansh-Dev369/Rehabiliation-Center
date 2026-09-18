import Link from 'next/link';

type Props = {
 items: { name: string; href: string }[];
};

export function Breadcrumbs({ items }: Props) {
 return (
 <nav aria-label="Breadcrumb" className="mb-6">
 <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
 {items.map((item, i) => {
 const isLast = i === items.length - 1;
 return (
 <li key={item.href} className="flex items-center gap-2">
 {isLast ? (
 <span className="text-ink">{item.name}</span>
 ): (
 <Link href={item.href} className="hover:text-teal transition-colors">
 {item.name}
 </Link>
 )}
 {!isLast && <span aria-hidden>/</span>}
 </li>
 );
 })}
 </ol>
 </nav>
 );
}
