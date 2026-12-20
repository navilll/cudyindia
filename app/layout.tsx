import Motion from '@/components/Motion';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import './modern.css';
export const metadata: Metadata={metadataBase:new URL('https://cudyindia.com'),title:{default:'Cudy India | Networking for the way you live',template:'%s | Cudy India'},description:'Discover Cudy home networking, PC accessories, business networking and ISP solutions in India.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-IN"><body><Motion/><Header/><main>{children}</main><Footer/></body></html>}
