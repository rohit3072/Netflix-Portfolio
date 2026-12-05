import type { Metadata } from 'next';
import './globals.css';
const description = 'Explore Rohit Roy’s full-stack projects, technical skills, internship experience and developer journey.';
export const metadata: Metadata = {
  title: 'Rohit Roy | Full Stack Developer | RohitFlix', description,
  keywords: ['Rohit Roy', 'Full Stack Developer', 'React', 'Django', 'Next.js', 'NestMatch', 'FinTrack'],
  authors: [{name: 'Rohit Roy'}],
  openGraph: {title: 'Rohit Roy | RohitFlix', description, type: 'website', images: ['/art/hero.webp']},
  twitter: {card: 'summary_large_image', title: 'Rohit Roy | RohitFlix', description, images: ['/art/hero.webp']},
  icons: {icon: '/rohitflix.svg'},
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
