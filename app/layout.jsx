import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});


export const metadata = {
  title: "Hadiel Enrollment Page",
  description: "Register with Hadiel from here",
};

export default function RootLayout({ children }) {
return (
  <html lang="en">
    <body className={inter.className}>{children}</body>
  </html>
)
}
