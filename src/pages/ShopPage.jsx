import { ShoppingBag, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const products = [
    { id: 1, name: 'Premium Leather Bag', category: 'Accessories', price: '$129.00', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Sandalwood Incense', category: 'Home', price: '$24.00', image: 'https://tse3.mm.bing.net/th/id/OIP.AUBdS0eSFk2bDMACKueAoAHaGa?w=800&h=692&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 3, name: 'Organic Face Cream', category: 'Beauty', price: '$45.00', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Wooden Desk Lamp', category: 'Furniture', price: '$89.00', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
    { id: 5, name: 'Silk Scarf', category: 'Accessories', price: '$55.00', image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
    { id: 6, name: 'Ceramic Vase', category: 'Home', price: '$38.00', image: 'https://images.stockcake.com/public/5/d/6/5d61da23-6c92-4045-b6c8-c6b5245812ff_large/rustic-ceramic-vase-stockcake.jpg' },
];

export function ShopPage() {
    const { addToCart } = useCart();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-brown-900">Shop</h1>
                    <p className="text-brown-500 mt-1">Discover our exclusive collection.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl shadow-sm border border-sandal-200 overflow-hidden hover:shadow-md transition-shadow group">
                        <div className="h-48 w-full bg-sandal-100 relative overflow-hidden">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity flex justify-end">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="bg-white/90 text-brown-900 p-2 rounded-full hover:bg-white hover:scale-110 transition-all shadow-lg"
                                    title="Add to Cart"
                                >
                                    <Plus className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                        <div className="p-4">
                            <span className="text-xs font-semibold text-brown-500 uppercase tracking-wider">{product.category}</span>
                            <h3 className="text-lg font-bold text-brown-900 mt-1">{product.name}</h3>
                            <div className="flex items-center justify-between mt-3">
                                <span className="text-lg font-bold text-brown-700">{product.price}</span>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="flex items-center text-sm font-medium text-brown-600 hover:text-brown-900"
                                >
                                    <ShoppingBag className="h-4 w-4 mr-1" />
                                    Add
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
