import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { BarChart3, Users, Package, Store, DollarSign, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const AdminDashboard = () => {
  const stats = [
    {
      title: 'إجمالي الطلبات',
      value: '1,234',
      change: '+12%',
      icon: Package,
      color: 'text-blue-600'
    },
    {
      title: 'إجمالي المبيعات',
      value: '2,540,000 أوقية',
      change: '+8%',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'المتاجر النشطة',
      value: '89',
      change: '+5%',
      icon: Store,
      color: 'text-purple-600'
    },
    {
      title: 'العملاء الجدد',
      value: '456',
      change: '+15%',
      icon: Users,
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">لوحة إدارة المنصة</h1>
          <p className="text-gray-600">مرحباً بك في لوحة إدارة وادي ريم</p>
        </div>

        <Routes>
          <Route path="/" element={
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                          <p className="text-sm text-green-600 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            {stat.change}
                          </p>
                        </div>
                        <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                          <stat.icon className="w-6 h-6" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>الطلبات الأخيرة</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[1, 2, 3, 4, 5].map((order) => (
                        <div key={order} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-semibold">طلب رقم #00{order}</p>
                            <p className="text-sm text-gray-600">منذ {order} ساعات</p>
                          </div>
                          <div className="text-left">
                            <p className="font-semibold">{(order * 1500).toLocaleString()} أوقية</p>
                            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                              مكتمل
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>المتاجر الجديدة</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: 'متجر الإلكترونيات الذكية', date: 'منذ يومين' },
                        { name: 'بوتيك الأزياء العصرية', date: 'منذ 3 أيام' },
                        { name: 'متجر الأجهزة المنزلية', date: 'منذ 4 أيام' },
                        { name: 'متجر الكتب والقرطاسية', date: 'منذ 5 أيام' },
                        { name: 'متجر المواد الغذائية', date: 'منذ أسبوع' }
                      ].map((store, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-semibold">{store.name}</p>
                            <p className="text-sm text-gray-600">{store.date}</p>
                          </div>
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            قيد المراجعة
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          } />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;