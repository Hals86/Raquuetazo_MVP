import Link from 'next/link';
import { useState } from 'react';
import { LayoutDashboard, Swords, Trophy, ListOrdered, Menu, X } from 'lucide-react';

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);

    const NavItem = ({ href, icon: Icon, text }) => (
        <Link href={href} className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-sky-100 hover:text-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2" aria-label={text}>
            <Icon className="w-5 h-5" />
            <span className="font-medium">{text}</span>
        </Link>
    );

    return (
        <div className="h-full flex flex-col bg-white border-r border-gray-200 shadow-sm md:w-64">
            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-200">
                <Link href="/dashboard" className="text-xl font-bold text-lime-500" aria-label="Raquetazo Dashboard Home">
                    Raquetazo
                </Link>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    type="button"
                    className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-sky-500"
                    aria-controls="mobile-sidebar"
                    aria-expanded="false"
                    aria-label="Toggle sidebar"
                >
                    <span className="sr-only">Open sidebar</span>
                    {isOpen ? (
                        <X className="block h-6 w-6" aria-hidden="true" />
                    ) : (
                        <Menu className="block h-6 w-6" aria-hidden="true" />
                    )}
                </button>
            </div>

            {/* Sidebar Content */}
            <aside className={`flex-grow p-4 space-y-2 ${isOpen ? 'block' : 'hidden'} md:block`}>
                <div className="hidden md:flex items-center justify-center mb-6">
                    <Link href="/dashboard" className="text-3xl font-bold text-lime-500" aria-label="Raquetazo Dashboard Home">
                        Raquetazo
                    </Link>
                </div>
                <nav className="space-y-1">
                    <NavItem href="/dashboard" icon={LayoutDashboard} text="Dashboard" />
                    <NavItem href="/dashboard/matches" icon={Swords} text="Matches" />
                    <NavItem href="/dashboard/tournaments" icon={Trophy} text="Tournaments" />
                    <NavItem href="/dashboard/rankings" icon={ListOrdered} text="Rankings" />
                </nav>
            </aside>
        </div>
    );
}
