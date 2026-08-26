import { Space_Grotesk, Caveat } from 'next/font/google'
import '../styles/globals.css'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'] })
const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat'
})

export const metadata = {
  title: 'Tarshit — Developer',
  description: 'Personal portfolio of Tarshit, a full-stack developer from Punjab, India',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.className} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  )
}
