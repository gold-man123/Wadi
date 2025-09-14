import React from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Phone, Mail, Package, ShoppingCart, Eye, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useCart } from '../context/CartContext';
import { stores, products } from '../mockData';

const StoreDetailPage = () => {
  const { storeId } = useParams();
  const { addToCart } = useCart();
  
  const store = stores.find(s => s.id === parseInt(storeId));
  const storeProducts = products.filter(p => p.store.id === parseInt(storeId));

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  if (!store) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">المتجر غير موجود</h2>
          <p className="text-gray-600">لم نتمكن من العثور على المتجر المطلوب</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Store Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <img 
                src={store.logo} 
                alt={store.nameAr}
                className="w-32 h-32 rounded-xl object-cover shadow-lg"
              />
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{store.nameAr}</h1>
                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-lg font-semibold">{store.rating}</span>
                      <span className="text-gray-600">({store.reviews} تقييم)</span>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800 w-fit">
                    متجر موثوق
                  </Badge>
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {store.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <Package className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-blue-900">{store.products}</p>
                      <p className="text-sm text-blue-700">منتج متوفر</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">الموقع</p>
                      <p className="text-sm text-green-700">{store.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <Phone className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="font-medium text-purple-900">الهاتف</p>
                      <p className="text-sm text-purple-700">{store.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Store Products */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">منتجات المتجر ({storeProducts.length})</h2>
          
          {storeProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {storeProducts.map((product) => (
                <Card key={product.id} className="product-card overflow-hidden group">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-image w-full h-48 object-cover"
                    />
                    {product.discount > 0 && (
                      <Badge className="discount-badge absolute top-2 right-2">
                        -{product.discount}%
                      </Badge>
                    )}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="flex gap-2">
                        <Button size="sm" variant="secondary" className="bg-white">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="secondary" className="bg-white">
                          <Heart className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-800 hover:text-blue-600 transition-colors mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="price-current text-lg font-bold">
                          {product.price.toLocaleString()} أوقية
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="price-original text-sm mr-2">
                            {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <Button 
                        size="sm" 
                        onClick={() => handleAddToCart(product)}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                لا توجد منتجات حالياً
              </h3>
              <p className="text-gray-600">
                سيتم إضافة منتجات جديدة قريباً
              </p>
            </div>
          )}
        </div>

        {/* Store Contact */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">تواصل مع المتجر</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">معلومات الاتصال</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span>{store.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span>{store.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span>{store.location}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">ساعات العمل</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>الأحد - الخميس</span>
                    <span>8:00 ص - 6:00 م</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الجمعة</span>
                    <span>2:00 م - 6:00 م</span>
                  </div>
                  <div className="flex justify-between">
                    <span>السبت</span>
                    <span>مغلق</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StoreDetailPage;