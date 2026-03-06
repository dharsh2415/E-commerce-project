import { Bell, Search, User, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export function Header() {
    const { cartItems } = useCart();
    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    return (
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-sandal-200 flex items-center justify-between px-6 sticky top-0 z-10">
            <div className="flex items-center flex-1">
                <div className="relative w-full max-w-md">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search className="h-5 w-5 text-brown-400" />
                    </span>
                    <input
                        type="text"
                        className="w-full py-2 pl-10 pr-4 text-sm text-brown-900 bg-sandal-50 border border-sandal-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent placeholder-brown-400"
                        placeholder="Search products, orders..."
                    />
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <button className="relative p-2 text-brown-600 hover:bg-sandal-100 rounded-full transition-colors">
                    <Bell className="h-6 w-6" />
                    <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <Link to="/cart" className="relative p-2 text-brown-600 hover:bg-sandal-100 rounded-full transition-colors">
                    <ShoppingCart className="h-6 w-6" />
                    {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 h-5 w-5 bg-brown-600 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                            {cartCount}
                        </span>
                    )}
                </Link>
                <div className="flex items-center space-x-2 pl-4 border-l border-sandal-200">
                    <Link to="/profile" className="h-9 w-9 rounded-full bg-brown-200 flex items-center justify-center text-brown-800 font-semibold cursor-pointer hover:bg-brown-300 transition-colors">
                        DH
                    </Link>
                    <div className="hidden md:block">
                        <Link to="/profile" className="text-sm font-medium text-brown-900 hover:underline">Dharshini</Link>
                        <p className="text-xs text-brown-500">Admin</p>
                    </div>
                </div>
            </div>
        </header>
    );
}
