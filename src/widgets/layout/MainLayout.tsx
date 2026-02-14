import { Link, Dropdown, Avatar } from '@heroui/react';
import type { ReactNode } from 'react';
import type { User } from '@shared/api/types/user';

interface LayoutProps {
    children: ReactNode;
    user?: User | null;
    onLogout: () => void;
}

export const MainLayout = ({ children, user, onLogout }: LayoutProps) => {
    const userEmail = user?.email || 'user@example.com';
    const initials = user ? `${user.profile.firstName[0]}${user.profile.lastName[0]}` : 'U';

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md flex items-center h-16 px-6 shadow-sm">
                <div className="flex items-center gap-8 w-full">
                    <Link href="/" className="font-bold text-xl text-black no-underline">
                        AGENCY<span className="text-blue-600">PORTAL</span>
                    </Link>

                    <nav className="hidden sm:flex items-center gap-6">
                        <Link
                            href="/"
                            className="text-sm font-medium text-gray-700 hover:text-blue-600 no-underline transition-colors"
                        >
                            Dashboard
                        </Link>
                        <Link
                            href="/billing"
                            className="text-sm font-medium text-gray-700 hover:text-blue-600 no-underline transition-colors"
                        >
                            Billing
                        </Link>
                    </nav>

                    <div className="ml-auto flex items-center gap-4">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button className="outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded-full transition-all">
                                    <Avatar className="cursor-pointer transition-transform ring-2 ring-blue-600">
                                        <Avatar.Image src={user?.profile.avatar} />
                                        <Avatar.Fallback className="bg-blue-600 text-white font-bold">
                                            {initials}
                                        </Avatar.Fallback>
                                    </Avatar>
                                </button>
                            </Dropdown.Trigger>
                            <Dropdown.Menu
                                aria-label="Profile Actions"
                                className="bg-white border rounded-lg shadow-xl p-2 min-w-[220px]"
                            >
                                <Dropdown.Item
                                    key="profile"
                                    className="p-2 border-b mb-2 cursor-default"
                                >
                                    <p className="text-xs text-gray-500 font-medium">
                                        Signed in as
                                    </p>
                                    <p className="font-bold text-sm text-gray-900 truncate">
                                        {userEmail}
                                    </p>
                                </Dropdown.Item>
                                <Dropdown.Item
                                    key="settings"
                                    className="p-2 hover:bg-gray-100 rounded-md cursor-pointer text-sm transition-colors"
                                >
                                    My Settings
                                </Dropdown.Item>
                                <Dropdown.Item
                                    key="logout"
                                    className="p-2 hover:bg-red-50 text-red-600 rounded-md cursor-pointer text-sm transition-colors font-medium"
                                    onPress={onLogout}
                                >
                                    Log Out
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </header>
            <main className="container mx-auto px-6 py-6 flex-grow">{children}</main>
        </div>
    );
};
