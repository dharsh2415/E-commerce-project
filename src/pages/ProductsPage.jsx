import { Edit2, MoreVertical, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
    { id: 1, name: 'Premium Leather Bag', category: 'Accessories', price: '$129.00', stock: 45, status: 'In Stock' },
    { id: 2, name: 'Sandalwood Incense', category: 'Home', price: '$24.00', stock: 120, status: 'In Stock' },
    { id: 3, name: 'Organic Face Cream', category: 'Beauty', price: '$45.00', stock: 8, status: 'Low Stock' },
    { id: 4, name: 'Wooden Desk Lamp', category: 'Furniture', price: '$89.00', stock: 0, status: 'Out of Stock' },
    { id: 5, name: 'Silk Scarf', category: 'Accessories', price: '$55.00', stock: 32, status: 'In Stock' },
];

export function ProductsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-brown-900">Products</h1>
                    <p className="text-brown-500 mt-1">Manage your product inventory.</p>
                </div>
                <Link to="/products/add" className="flex items-center px-4 py-2 bg-brown-600 text-white rounded-lg hover:bg-brown-700 transition-colors">
                    <Plus className="h-5 w-5 mr-2" />
                    Add Product
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-sandal-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-sandal-100 text-brown-700 text-sm">
                            <th className="px-6 py-4 font-semibold">Product Name</th>
                            <th className="px-6 py-4 font-semibold">Category</th>
                            <th className="px-6 py-4 font-semibold">Price</th>
                            <th className="px-6 py-4 font-semibold">Stock</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-sandal-100">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-sandal-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 rounded-lg bg-brown-100 mr-3"></div>
                                        <span className="font-medium text-brown-900">{product.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-brown-600">{product.category}</td>
                                <td className="px-6 py-4 font-medium text-brown-900">{product.price}</td>
                                <td className="px-6 py-4 text-brown-600">{product.stock}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                                ${product.status === 'In Stock' ? 'bg-green-100 text-green-800' :
                                            product.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'}`}>
                                        {product.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end space-x-2">
                                        <button className="p-1.5 text-brown-400 hover:text-brown-700 hover:bg-sandal-100 rounded">
                                            <Edit2 className="h-4 w-4" />
                                        </button>
                                        <button className="p-1.5 text-red-400 hover:text-red-700 hover:bg-red-50 rounded">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
