import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = {
 metadataBase:new URL('https://tamanash-chakraborty.vercel.app'),alternates:{canonical:'/'},
 title: 'Tamanash Chakraborty — Inside My World', description:'A developer and designer in Kolkata. Explore my interactive experiments, web apps for local businesses, AWS campus work and writing.',
 icons:{icon:'/favicon.svg'}, openGraph:{title:'Tamanash Chakraborty',description:'From a desk in Kolkata to the people I build for.',images:['/room.webp']}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><head>
 <link rel="manifest" href="/manifest.webmanifest" crossOrigin="use-credentials"/>
 <link rel="apple-touch-icon" href="/apple-touch-icon.png"/>
 <meta name="theme-color" content="#080f29"/>
 <meta name="mobile-web-app-capable" content="yes"/>
 <meta name="apple-mobile-web-app-title" content="Tamanash"/>
 </head><body>{children}</body></html>}
