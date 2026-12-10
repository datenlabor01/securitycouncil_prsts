import type { Metadata } from 'next';
import './style.css';
export const metadata: Metadata = { title: 'PRST Explorer', description: 'Explore UN Security Council Presidential Statements and their paragraphs' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
