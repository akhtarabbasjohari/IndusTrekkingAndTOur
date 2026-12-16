import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = {title:'Indus Trekking & Tour — Admin', icons:{icon:'/favicon.ico',apple:'/apple-touch-icon.png'}, robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="en"><body>{children}</body></html>}
