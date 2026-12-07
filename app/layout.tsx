import type {Metadata} from 'next';import {Cormorant_Garamond,DM_Sans} from 'next/font/google';import './globals.css';
const heading=Cormorant_Garamond({subsets:['latin'],weight:['400','500','600'],variable:'--font-cormorant',display:'swap'});const body=DM_Sans({subsets:['latin'],variable:'--font-dm',display:'swap'});
export const metadata:Metadata={title:'Studio Terra Interiors | Dubai Interior Design',description:'Warm, considered interior design for villas, apartments and small commercial spaces in Dubai.',icons:{icon:'/icon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${heading.variable} ${body.variable}`}>{children}</body></html>}
