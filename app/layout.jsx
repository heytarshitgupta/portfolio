import { Space_Grotesk, Caveat } from 'next/font/google'
import Terminal from '@/components/ui/Terminal'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import '../styles/globals.css'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' })

export const metadata = {
  title: "Tarshit — Full Stack Developer",
  description: "Personal portfolio of Tarshit, a full-stack developer from Punjab, India. Building cross-platform products with Flutter, Next.js, and AI.",
  keywords: ["Tarshit", "Full Stack Developer", "Flutter", "Next.js", "Punjab", "India", "Portfolio"],
  authors: [{ name: "Tarshit" }],
  openGraph: {
    title: "Tarshit — Full Stack Developer",
    description: "Building products that solve real problems.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tarshit — Full Stack Developer",
    description: "Building products that solve real problems.",
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.className} ${caveat.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
        <Terminal />
      </body>
    </html>
  )
}
