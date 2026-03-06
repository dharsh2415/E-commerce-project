import { ArrowUpRight, DollarSign, Package, ShoppingBag, Users } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 5000 },
    { name: 'Apr', sales: 2780 },
    { name: 'May', sales: 1890 },
    { name: 'Jun', sales: 2390 },
    { name: 'Jul', sales: 3490 },
];

const StatCard = ({ title, value, change, icon: Icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-sandal-200">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-brown-500">{title}</p>
                <h3 className="text-2xl font-bold text-brown-900 mt-1">{value}</h3>
            </div>
            <div className="p-3 bg-sandal-100 rounded-lg">
                <Icon className="h-6 w-6 text-brown-600" />
            </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 flex items-center font-medium">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                {change}
            </span>
            <span className="text-brown-400 ml-2">from last month</span>
        </div>
    </div>
);

export function DashboardPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-brown-900">Dashboard Overview</h1>
                <p className="text-brown-500 mt-1">Welcome back, here's what's happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value="$45,231" change="+20.1%" icon={DollarSign} />
                <StatCard title="Total Orders" value="+573" change="+12.5%" icon={ShoppingBag} />
                <StatCard title="Total Products" value="1,203" change="+5.2%" icon={Package} />
                <StatCard title="Active Customers" value="2,405" change="+15.3%" icon={Users} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-sandal-200">
                    <h3 className="text-lg font-bold text-brown-900 mb-4">Revenue Analytics</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8d6e63" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8d6e63" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eaddd7" />
                                <XAxis dataKey="name" stroke="#a1887f" />
                                <YAxis stroke="#a1887f" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderColor: '#d7b695', color: '#5d4037' }}
                                    itemStyle={{ color: '#5d4037' }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#5d4037" fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-sandal-200">
                    <h3 className="text-lg font-bold text-brown-900 mb-4">Recent Sales</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center justify-between p-3 hover:bg-sandal-50 rounded-lg transition-colors cursor-pointer">
                                <div className="flex items-center space-x-3">
                                    <div className="h-10 w-10 rounded-full bg-sandal-200 flex items-center justify-center text-brown-700 font-bold text-xs">
                                        DH
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-brown-900">Dharshini</p>
                                        <p className="text-xs text-brown-500">2 minutes ago</p>
                                    </div>
                                </div>
                                <div className="font-medium text-brown-900">+$120.00</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
