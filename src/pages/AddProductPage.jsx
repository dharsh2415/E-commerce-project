import { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function AddProductPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        category: 'Accessories',
        price: '',
        stock: '',
        status: 'In Stock'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would send an API request to add the product
        console.log('Product added:', formData);
        alert('Product Added Successfully (Demo)');
        navigate('/products');
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center space-x-4">
                <button
                    onClick={() => navigate('/products')}
                    className="p-2 text-brown-500 hover:text-brown-900 hover:bg-brown-100 rounded-full transition-colors"
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-brown-900">Add New Product</h1>
                    <p className="text-brown-500 mt-1">Fill in the details to add a product to your inventory.</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-sandal-200 overflow-hidden p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-brown-700 mb-2">Product Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            placeholder="e.g., Premium Leather Bag"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-brown-700 mb-2">Category</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            >
                                <option>Accessories</option>
                                <option>Home</option>
                                <option>Beauty</option>
                                <option>Furniture</option>
                                <option>Clothing</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-brown-700 mb-2">Price ($)</label>
                            <input
                                type="number"
                                name="price"
                                step="0.01"
                                required
                                value={formData.price}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                                placeholder="0.00"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-brown-700 mb-2">Stock Quantity</label>
                            <input
                                type="number"
                                name="stock"
                                required
                                value={formData.stock}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                                placeholder="0"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-brown-700 mb-2">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            >
                                <option>In Stock</option>
                                <option>Low Stock</option>
                                <option>Out of Stock</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button
                            type="submit"
                            className="flex items-center px-6 py-2 bg-brown-600 text-white font-medium rounded-lg hover:bg-brown-700 transition-colors shadow-sm"
                        >
                            <Save className="h-5 w-5 mr-2" />
                            Save Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
