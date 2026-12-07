'use client';
import * as React from 'react'; import * as D from '@radix-ui/react-dialog'; import {X} from 'lucide-react';
export const Dialog=D.Root,DialogTrigger=D.Trigger,DialogTitle=D.Title,DialogDescription=D.Description;
export function DialogContent({children}: {children:React.ReactNode}){return <D.Portal><D.Overlay className="fixed inset-0 z-50 bg-ink/70"/><D.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-auto bg-cream p-5 md:p-8">{children}<D.Close aria-label="Close project" className="absolute right-3 top-3 rounded-full bg-cream p-2"><X size={20}/></D.Close></D.Content></D.Portal>}
