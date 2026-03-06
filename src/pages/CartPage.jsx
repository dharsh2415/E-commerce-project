import { Minus, Plus, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export function CartPage() {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
                <div className="h-24 w-24 bg-sandal-100 rounded-full flex items-center justify-center">
                    <ShoppingCart className="h-10 w-10 text-brown-400" />
                </div>
                <h2 className="text-2xl font-bold text-brown-900">Your cart is empty</h2>
                <p className="text-brown-500">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/shop" className="mt-4 px-6 py-2 bg-brown-600 text-white rounded-lg hover:bg-brown-700 transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-brown-900 flex items-center">
                    <ShoppingCart className="mr-3 h-6 w-6" /> Shopping Cart
                </h1>
                <p className="text-brown-500 mt-1">Review your items and proceed to checkout.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="flex-1 space-y-4">
                    {cartItems.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl shadow-sm border border-sandal-200 p-4 flex flex-col sm:flex-row items-center gap-4">
                            <div className="h-24 w-24 rounded-lg bg-sandal-100 overflow-hidden flex-shrink-0">
                                {item.image ? (
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-brown-100 flex items-center justify-center text-brown-400 font-bold">No Img</div>
                                )}
                            </div>
                            <div className="flex-1 text-center sm:text-left">
                                <h3 className="text-lg font-bold text-brown-900">{item.name}</h3>
                                <p className="text-sm text-brown-500">{item.category}</p>
                                <p className="text-brown-700 font-semibold mt-1">{item.price}</p>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center border border-sandal-200 rounded-lg">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="p-2 text-brown-500 hover:text-brown-900 hover:bg-sandal-50 rounded-l-lg transition-colors"
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <span className="w-10 text-center font-medium text-brown-900">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="p-2 text-brown-500 hover:text-brown-900 hover:bg-sandal-50 rounded-r-lg transition-colors"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Remove Item"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="w-full lg:w-80 space-y-4">
                    <div className="bg-white rounded-xl shadow-sm border border-sandal-200 p-6">
                        <h2 className="text-lg font-bold text-brown-900 border-b border-sandal-100 pb-4 mb-4">Order Summary</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between text-brown-600">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-brown-600">
                                <span>Shipping</span>
                                <span>$10.00</span>
                            </div>
                            <div className="flex justify-between text-brown-600">
                                <span>Tax (8%)</span>
                                <span>${(cartTotal * 0.08).toFixed(2)}</span>
                            </div>
                            <div className="border-t border-sandal-100 pt-3 mt-3 flex justify-between font-bold text-lg text-brown-900">
                                <span>Total</span>
                                <span>${(cartTotal + 10 + (cartTotal * 0.08)).toFixed(2)}</span>
                            </div>
                        </div>
                        <button className="w-full mt-6 py-3 px-4 bg-brown-800 hover:bg-brown-900 text-white rounded-lg font-medium flex items-center justify-center transition-colors shadow-sm">
                            Proceed to Checkout
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
