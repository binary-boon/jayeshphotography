import './globals.css'
import { Ledger ,Old_Standard_TT } from 'next/font/google'
import Header from '../components/header';
import FooterWeb from '../components/FooterWeb/FooterWeb';
import WhatsAppButton from '../components/WhatsappBtn/Whatsappbtn';


const ledger = Ledger({ weight: '400', subsets: ['latin'] });
const oldStandardTT = Old_Standard_TT({ weight: ['400', '700'], subsets: ['latin'] });


export const metadata = {
  title: 'Jayesh Photography',
  description: 'Jayesh Photography captures the magic of your wedding through artistic photography and cinematic films. Specializing in pre-wedding shoots, candid moments, and timeless storytelling, we turn your celebrations into unforgettable visual memories.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${ledger.className} ${oldStandardTT.className}`}>
        <Header />
        {children}
        <WhatsAppButton/>
        <FooterWeb/>
      </body>
    </html>
  )
}
