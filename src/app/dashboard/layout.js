import Sidebar from '../../components/dashboard/Sidebar';
import Topbar from '../../components/dashboard/Topbar';
import '../../styles/globals.css';

export const metadata = {
    title: 'Raquetazo Dashboard',
    description: 'Manage your tennis and padel tournaments dashboard',
};

export default function DashboardLayout({ children }) {
    return (
        <html lang="en">
            <body className="font-sans antialiased bg-gray-50 text-gray-900 min-h-screen flex flex-col md:flex-row">
                <Sidebar />
                <div className="flex flex-col flex-grow">
                    <Topbar />
                    <main className="flex-grow p-4 md:p-6 lg:p-8">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    );
}
