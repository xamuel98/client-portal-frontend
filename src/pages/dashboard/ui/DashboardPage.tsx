export const DashboardPage = () => {
    return (
        <div className="py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-10">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-4">
                    Agency <span className="text-blue-600">Overview</span>
                </h1>
                <p className="text-xl text-gray-500 max-w-3xl">
                    Welcome back. Here's what's happening with your agency today.
                </p>
            </header>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10">
                <StatCard
                    title="Active Projects"
                    value="12"
                    subtext="+2 from last month"
                    icon="📁"
                />
                <StatCard title="Total Clients" value="48" subtext="3 new this week" icon="👥" />
                <StatCard title="Revenue" value="$24,500" subtext="+15% vs last month" icon="💰" />
                <StatCard
                    title="Pending Invoices"
                    value="7"
                    subtext="Avg. 4 days overdue"
                    icon="📄"
                />
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                        Recent Projects
                    </h3>
                    <ul className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <li
                                key={i}
                                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer group"
                            >
                                <div>
                                    <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                        Client Project Alpha {i}
                                    </p>
                                    <p className="text-sm text-gray-500">Last activity 2h ago</p>
                                </div>
                                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                                    Active
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        Upcoming Deadlines
                    </h3>
                    <div className="space-y-4">
                        <p className="text-gray-500 text-center py-12 italic border-2 border-dashed border-gray-100 rounded-xl">
                            No immediate deadlines. You're all caught up!
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
};

const StatCard = ({
    title,
    value,
    subtext,
    icon,
}: {
    title: string;
    value: string;
    subtext: string;
    icon: string;
}) => (
    <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">{icon}</span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                {title}
            </span>
        </div>
        <div className="space-y-1">
            <p className="text-3xl font-black text-gray-900">{value}</p>
            <p className="text-xs text-gray-500">{subtext}</p>
        </div>
    </div>
);
