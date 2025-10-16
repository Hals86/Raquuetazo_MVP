export default function DashboardCard({ title, value, icon: Icon, description }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-start space-x-4">
            {Icon && (
                <div className="flex-shrink-0 p-3 rounded-full bg-sky-100 text-sky-600">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
            )}
            <div>
                <h3 className="text-gray-500 text-sm font-medium leading-5">{title}</h3>
                <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
                {description && <p className="mt-2 text-sm text-gray-400">{description}</p>}
            </div>
        </div>
    );
}
