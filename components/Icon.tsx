import type { LucideIcon } from 'lucide-react';

type Props = {
 icon: LucideIcon;
 size?: number;
 className?: string;
 'aria-hidden'?: boolean;
};

export function HandDrawnIcon({ icon: IconComponent, size = 28, className = '',...rest }: Props) {
 return (
 <IconComponent
 size={size}
 strokeWidth={1.6}
 strokeLinecap="round"
 strokeLinejoin="round"
 className={className}
 aria-hidden={rest['aria-hidden'] ?? true}
 />
 );
}
