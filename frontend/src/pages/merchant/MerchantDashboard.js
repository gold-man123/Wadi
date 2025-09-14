import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Package, DollarSign, Eye, TrendingUp, Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { products } from '../../mockData';

const MerchantDashboard = () => {
  const merchantStats = [
    {
      title: 'إجمالي المنتجات',
      value: '24',
      change: '+3 هذا الشهر',
      icon: Package,
      color: 'text-blue-600'
    },
    {
      title: 'إجمالي المبيعات',
      value: '45,600 أوقية',
      change: '+12% من الشهر الماضي',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'المشاهدات',
      value: '1,234',
      change: '+18% هذا الأسبوع',
      icon: Eye,
      color: 'text-purple-600'
    }
  ];

  // Mock merchant products (first 3 products)
  const merchantProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">لوحة التاجر</h1>
              <p className="text-gray-600">إدارة متجرك ومنتجاتك</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 ml-2" />
              إضافة منتج جديد
            </Button>
          </div>
        </div>

        <Routes>
          <Route path="/" element={
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {merchantStats.map((stat, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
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

              {/* Products Management */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>منتجاتي</CardTitle>
                    <Button variant="outline" size="sm">
                      عرض الكل
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {merchantProducts.map((product) => (
                      <div key={product.id} className="flex items-center gap-4 p-4 border rounded-lg">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{product.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-lg font-bold text-blue-600">
                              {product.price.toLocaleString()} أوقية
                            </span>
                            <Badge variant="outline" className="text-green-600">
                              متوفر
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-center">
                            <p className="text-sm font-medium">{product.reviews}</p>
                            <p className="text-xs text-gray-500">مبيعة</p>
                          </div>
                          <div className="flex gap-1 mr-4">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-red-600">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Orders */}
              <div className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>الطلبات الأخيرة</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[1, 2, 3].map((order) => (
                        <div key={order} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-semibold">طلب رقم #00{order}</p>
                            <p className="text-sm text-gray-600">منذ {order} ساعات</p>
                          </div>
                          <div className="text-left">
                            <p className="font-semibold">{(order * 800).toLocaleString()} أوقية</p>
                            <Badge className={
                              order === 1 ? 'bg-green-100 text-green-800' :
                              order === 2 ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }>
                              {order === 1 ? 'تم التوصيل' : order === 2 ? 'قيد الشحن' : 'جديد'}
                            </Badge>
                          </div>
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

export default MerchantDashboard;