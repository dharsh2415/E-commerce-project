import { useState } from 'react';
import { User, Mail, Phone, MapPin, Save, Camera } from 'lucide-react';

export function ProfilePage() {
    const [profile, setProfile] = useState({
        firstName: 'Dharshini',
        lastName: '',
        email: 'dharshini@example.com',
        phone: '+1 (555) 123-4567',
        address: '123 Luxury Avenue, Beverly Hills, CA 90210'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Profile Updated (Demo)');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-brown-900">My Profile</h1>
                <p className="text-brown-500 mt-1">Manage your account settings and personal information.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-sandal-200 overflow-hidden">
                <div className="p-8 border-b border-sandal-100 flex items-center space-x-6">
                    <div className="relative">
                        <div className="h-24 w-24 rounded-full bg-brown-200 flex items-center justify-center text-brown-800 text-3xl font-bold">
                            DH
                        </div>
                        <button className="absolute bottom-0 right-0 p-1.5 bg-brown-600 text-white rounded-full hover:bg-brown-700 border-2 border-white transition-colors">
                            <Camera className="h-4 w-4" />
                        </button>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-brown-900">{profile.firstName} {profile.lastName}</h2>
                        <p className="text-brown-500">Administrator</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <h3 className="text-lg font-semibold text-brown-800 mb-4 border-b border-sandal-100 pb-2">Personal Information</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-brown-700 mb-2 flex items-center">
                                <User className="h-4 w-4 mr-2" /> First Name
                            </label>
                            <input
                                type="text"
                                name="firstName"
                                value={profile.firstName}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-brown-700 mb-2 flex items-center">
                                <User className="h-4 w-4 mr-2" /> Last Name
                            </label>
                            <input
                                type="text"
                                name="lastName"
                                value={profile.lastName}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-brown-700 mb-2 flex items-center">
                                <Mail className="h-4 w-4 mr-2" /> Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-brown-700 mb-2 flex items-center">
                                <Phone className="h-4 w-4 mr-2" /> Phone Number
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={profile.phone}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-brown-700 mb-2 flex items-center">
                                <MapPin className="h-4 w-4 mr-2" /> Address
                            </label>
                            <input
                                type="text"
                                name="address"
                                value={profile.address}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-sandal-50 border border-sandal-200 rounded-lg text-brown-900 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="pt-6 flex justify-end">
                        <button
                            type="submit"
                            className="flex items-center px-6 py-2 bg-brown-600 text-white font-medium rounded-lg hover:bg-brown-700 transition-colors shadow-sm"
                        >
                            <Save className="h-5 w-5 mr-2" />
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
