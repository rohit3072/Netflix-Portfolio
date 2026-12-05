import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata={title:'Rohit Roy | RohitFlix',description:'Explore the projects, skills and experience of Rohit Roy, full stack developer and computer science engineering student.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
