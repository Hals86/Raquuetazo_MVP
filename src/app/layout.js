import '../styles/globals.css';
import Navbar from '../components/ui/Navbar';
import Footer from '../components/ui/Footer';

export const metadata = {
  title: 'Raquetazo',
  description: 'Manage your tennis and padel tournaments',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
