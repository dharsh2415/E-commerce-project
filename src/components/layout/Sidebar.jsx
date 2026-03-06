import { LayoutDashboard, Package, LogOut, Store, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Shop', href: '/shop', icon: Store },
    { name: 'Products', href: '/products', icon: Package },
    { name: 'Cart', href: '/cart', icon: ShoppingBag },
];

export function Sidebar() {
    const location = useLocation();

    return (
        <div className="flex flex-col w-64 bg-brown-900 text-sandal-50 h-screen border-r border-brown-800">
            <div className="flex items-center justify-center h-16 border-b border-brown-800">
                <h1 className="text-2xl font-bold tracking-wider text-sandal-400">LUXE<span className="text-sandal-100">MART</span></h1>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
                <nav className="px-4 space-y-2">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={cn(
                                    "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors group",
                                    isActive
                                        ? "bg-brown-800 text-sandal-400"
                                        : "text-sandal-200 hover:bg-brown-800 hover:text-sandal-100"
                                )}
                            >
                                <Icon className={cn("mr-3 h-5 w-5", isActive ? "text-sandal-400" : "text-sandal-500 group-hover:text-sandal-100")} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>
            <div className="p-4 border-t border-brown-800">
                <button className="flex items-center w-full px-4 py-2 text-sm font-medium text-sandal-200 rounded-lg hover:bg-brown-800 hover:text-sandal-100 transition-colors">
                    <LogOut className="mr-3 h-5 w-5 text-sandal-500 group-hover:text-sandal-100" />
                    Logout
                </button>
            </div>
        </div>
    );
}
