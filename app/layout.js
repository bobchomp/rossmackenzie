import { Poppins } from 'next/font/google';
import Header from '../components/Header';
import DroneBackground from '../components/DroneBackground';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600'],
});

export const metadata = {
  title: 'rossmackenzie.co.uk',
  description:
    'Only one life, twill soon be past, only what’s done for Christ will last. And when I am dying, how happy, I’ll be, if the lamp of my life has been burned out for Thee. — Charles Studd',
  icons: {
    icon: 'data:,',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <DroneBackground />
        <Header />
        {children}
      </body>
    </html>
  );
}
