import type { ReactNode } from 'react';

type Props = {
 children: ReactNode;
 light?: boolean;
 className?: string;
};

export function LabelTag({ children, light = false, className = '' }: Props) {
 return (
 <span className={`label-tag ${light ? 'label-tag--light': ''} ${className}`}>
 {children}
 </span>
 );
}
