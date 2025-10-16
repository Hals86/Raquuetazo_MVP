import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-sm font-sans relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <Link href="/" className="text-2xl font-bold text-lime-500" aria-label="Raquetazo Home">
                                Raquetazo
                            </Link>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            <NavLink href="/" text="Home" />
                            <NavLink href="/rankings" text="Rankings" />
                            <NavLink href="/tournaments" text="Tournaments" />
                        </div>
                    </div>
                    <div className="hidden sm:ml-6 sm:flex sm:items-center">
                        <Link href="/auth/login" className="px-4 py-2 border border-sky-500 text-sky-500 text-sm font-medium rounded-md hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2" aria-label="Login">
                            Login
                        </Link>
                        <Link href="/auth/register" className="ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-sky-500 hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2" aria-label="Register">
                            Register
                        </Link>
                    </div>
                    <div className="-mr-2 flex items-center sm:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-sky-500"
                            aria-controls="mobile-menu"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? (
                                <X className="block h-6 w-6" aria-hidden="true" />
                            ) : (
                                <Menu className="block h-6 w-6" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="sm:hidden absolute top-16 left-0 w-full bg-white shadow-lg pb-4" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        <NavLinkMobile href="/" text="Home" />
                        <NavLinkMobile href="/rankings" text="Rankings" />
                        <NavLinkMobile href="/tournaments" text="Tournaments" />
                    </div>
                    <div className="pt-4 pb-3 border-t border-gray-200">
                        <div className="flex items-center px-5">
                            <Link href="/auth/login" className="block w-full text-center px-4 py-2 border border-sky-500 text-sky-500 text-base font-medium rounded-md hover:bg-sky-50" aria-label="Login">
                                Login
                            </Link>
                        </div>
                        <div className="mt-3 flex items-center px-5">
                            <Link href="/auth/register" className="block w-full text-center px-4 py-2 border border-transparent text-base font-medium rounded-md text-white bg-sky-500 hover:bg-sky-600" aria-label="Register">
                                Register
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}

function NavLink({ href, text }) {
    return (
        <Link href={href} className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-900 hover:border-sky-500 hover:text-sky-500 focus:outline-none focus:border-sky-500 focus:text-sky-500" aria-current={text === "Home" ? "page" : undefined}>
            {text}
        </Link>
    );
}

function NavLinkMobile({ href, text }) {
    return (
        <Link href={href} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus:bg-gray-50 focus:text-gray-900" aria-current={text === "Home" ? "page" : undefined}>
            {text}
        </Link>
    );
}
