import {Noto_Sans_Bengali} from 'next/font/google';
import './globals.css';
const font=Noto_Sans_Bengali({subsets:['bengali','latin'],variable:'--font'});
export const metadata={title:'Dream Corner Event | Event Decoration in Dhaka',description:'Birthday, anniversary, baby shower and party decoration in Dhaka. Book on WhatsApp.'};
export default function Layout({children}){return <html lang="en" className={font.variable}><body className="bg-cream font-sans text-plum antialiased">{children}</body></html>}
