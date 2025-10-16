import { Bell } from 'lucide-react';

export default function Topbar() {
    return (
        <header className="bg-white border-b border-gray-200 p-4 flex items-center justify-end shadow-sm">
            <div className="flex items-center space-x-4">
                <button className="relative p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-sky-500 rounded-full" aria-label="Notifications">
                    <Bell className="h-6 w-6" aria-hidden="true" />
                    {/* Placeholder for notification count */}
                    <span className="absolute top-1 right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">3</span>
                </button>
                <div className="flex items-center space-x-2">
                    <img
                        className="h-9 w-9 rounded-full bg-gray-200 object-cover"
                        src="/next.svg" // Placeholder image
                        alt="User profile"
                    />
                    <span className="text-gray-700 font-medium hidden sm:block">John Doe</span>
                </div>
            </div>
        </header>
    );
}
