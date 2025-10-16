import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-gray-200 py-6 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                <p>&copy; {currentYear} Raquetazo. All rights reserved.</p>
                <div className="flex space-x-4 mt-4 md:mt-0">
                    <Link href="/privacy" className="hover:text-sky-500 focus:outline-none focus:text-sky-500" aria-label="Privacy Policy">
                        Privacy Policy
                    </Link>
                    <Link href="/terms" className="hover:text-sky-500 focus:outline-none focus:text-sky-500" aria-label="Terms of Service">
                        Terms of Service
                    </Link>
                </div>
            </div>
        </footer>
    );
}
