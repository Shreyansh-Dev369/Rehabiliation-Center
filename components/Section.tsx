import type { ReactNode } from 'react';

type Props = {
 children: ReactNode;
 className?: string;
 variant?: 'white' | 'snow' | 'warm' | 'band';
 id?: string;
};

export function Section({ children, className = '', variant = 'white', id }: Props) {
 const bg = {
 white: 'bg-white',
 snow: 'bg-snow',
 warm: 'bg-warm-white',
 band: 'bg-teal-band text-white',
 }[variant];

 return (
 <section id={id} className={`${bg} py-16 md:py-24 ${className}`}>
 <div className="max-w-container mx-auto px-5 md:px-6">{children}</div>
 </section>
 );
}
