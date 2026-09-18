import type { ReactNode } from 'react';

type Props = {
 children: ReactNode;
 className?: string;
 variant?: 'default' | 'elevated' | 'trust';
 hoverable?: boolean;
};

export function Card({ children, className = '', variant = 'default', hoverable = false }: Props) {
 const variants = {
 default: 'bg-white border border-border-light',
 elevated: 'bg-white border border-border-cool',
 trust: 'bg-snow border border-border-cool border-l-4 border-l-teal',
 };

 const hover = hoverable
 ? 'transition-all duration-200 hover:border-teal hover:bg-teal-muted/30': '';

 return (
 <div className={`rounded-card p-7 md:p-8 ${variants[variant]} ${hover} ${className}`}>
 {children}
 </div>
 );
}
