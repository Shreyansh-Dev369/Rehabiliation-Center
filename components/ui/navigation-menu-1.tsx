'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { NavigationMenu as NavigationMenuPrimitive } from '@base-ui-components/react/navigation-menu';
import { cva } from 'class-variance-authority';
import { ChevronDownIcon } from 'lucide-react';

function NavigationMenu({
 className,
 children,...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root>) {
 return (
 <NavigationMenuPrimitive.Root
 data-slot="navigation-menu"
 className={cn(
 'group/navigation-menu relative flex max-w-max flex-1 items-center justify-center',
 className,
 )}
 {...props}
 >
 {children}
 </NavigationMenuPrimitive.Root>
 );
}

function NavigationMenuList({
 className,...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
 return (
 <NavigationMenuPrimitive.List
 data-slot="navigation-menu-list"
 className={cn('group flex flex-1 list-none items-center justify-center gap-1', className)}
 {...props}
 />
 );
}

function NavigationMenuItem({
 className,...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
 return (
 <NavigationMenuPrimitive.Item
 data-slot="navigation-menu-item"
 className={cn('relative', className)}
 {...props}
 />
 );
}

const navigationMenuTriggerStyle = cva(
 'group inline-flex h-10 w-max items-center justify-center rounded-full px-4 py-2 text-[15px] font-medium text-body hover:bg-teal-muted hover:text-teal focus:bg-teal-muted focus:text-teal data-[popup-open]:bg-teal-muted data-[popup-open]:text-teal transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal/40',
);

function NavigationMenuTrigger({
 className,
 children,...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
 return (
 <NavigationMenuPrimitive.Trigger
 data-slot="navigation-menu-trigger"
 className={cn(navigationMenuTriggerStyle(), 'group', className)}
 {...props}
 >
 {children}{' '}
 <ChevronDownIcon
 className="relative top-[1px] ms-1 size-3.5 transition-transform duration-300 group-data-[popup-open]:rotate-180"
 aria-hidden="true"
 />
 </NavigationMenuPrimitive.Trigger>
 );
}

function NavigationMenuContent({
 className,...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
 return (
 <NavigationMenuPrimitive.Content
 data-slot="navigation-menu-content"
 className={cn(
 'w-[calc(100vw_-_40px)] h-full p-3 sm:w-max xs:min-w-[420px]',
 'transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)]',
 'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0',
 'data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%]',
 'data-[starting-style]:data-[activation-direction=right]:translate-x-[50%]',
 'data-[ending-style]:data-[activation-direction=left]:translate-x-[50%]',
 'data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]',
 className,
 )}
 {...props}
 />
 );
}

function NavigationMenuPortal({...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Portal>) {
 return <NavigationMenuPrimitive.Portal data-slot="navigation-menu-portal" {...props} />;
}

function NavigationMenuPositioner({
 className,
 children,...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Positioner>) {
 return (
 <NavigationMenuPortal>
 <NavigationMenuPrimitive.Positioner
 data-slot="navigation-menu-positioner"
 sideOffset={10}
 collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
 collisionAvoidance={{ side: 'none' }}
 className={cn(
 "box-border h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:right-0 data-[side=top]:before:left-0 data-[side=top]:before:h-2.5 z-[60]",
 className,
 )}
 style={
 {
 '--duration': '0.3s',
 '--easing': 'cubic-bezier(0.22, 1, 0.36, 1)',
 } as React.CSSProperties
 }
 {...props}
 >
 {children}
 </NavigationMenuPrimitive.Positioner>
 </NavigationMenuPortal>
 );
}

function NavigationMenuPopup({
 className,
 children,...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Popup>) {
 return (
 <NavigationMenuPrimitive.Popup
 className={cn(
 'relative h-[var(--popup-height)] origin-[var(--transform-origin)] rounded-card bg-white shadow-[0_20px_60px_-15px_rgba(17,17,17,0.15)] outline-1 outline-border-light transition-[opacity,transform,width,height,scale,translate] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 w-[var(--popup-width)] xs:w-[var(--popup-width)] overflow-hidden',
 className,
 )}
 {...props}
 >
 {children}
 <NavigationMenuViewport />
 </NavigationMenuPrimitive.Popup>
 );
}

function NavigationMenuViewport({
 className,...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
 return (
 <NavigationMenuPrimitive.Viewport
 className={cn('relative h-full w-full overflow-hidden', className)}
 {...props}
 />
 );
}

function NavigationMenuLink({
 className,...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
 return (
 <NavigationMenuPrimitive.Link
 data-slot="navigation-menu-link"
 className={cn(
 "data-[active]:bg-teal-muted data-[active]:text-teal hover:bg-teal-muted hover:text-teal focus:bg-teal-muted focus:text-teal flex flex-col gap-1 rounded-2xl p-3 text-sm transition-all outline-none focus-visible:ring-2 focus-visible:ring-teal/40",
 className,
 )}
 {...props}
 />
 );
}

export {
 NavigationMenu,
 NavigationMenuPortal,
 NavigationMenuList,
 NavigationMenuItem,
 NavigationMenuContent,
 NavigationMenuTrigger,
 NavigationMenuLink,
 NavigationMenuPositioner,
 NavigationMenuViewport,
 navigationMenuTriggerStyle,
 NavigationMenuPopup,
};
