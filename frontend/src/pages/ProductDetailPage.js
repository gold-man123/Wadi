import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Eye, Plus, Minus, Share, Truck, Shield, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useCart } from '../context/CartContext';
import { useToast } from '../hooks/use-toast';
import { products } from '../mockData';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">المنتج غير موجود</h2>
          <p className="text-gray-600">لم نتمكن من العثور على المنتج المطلوب</p>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast({
      title: "تم إضافة المنتج",
      description: `تم إضافة ${quantity} من ${product.name} إلى السلة`,
    });
  };

  const productImages = [product.image, product.image, product.image, product.image];

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
              <img 
                src={productImages[selectedImageIndex]} 
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImageIndex === index ? 'border-blue-600' : 'border-gray-200'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-blue-600">
                  {product.store.nameAr}
                </Badge>
                {product.isNew && <Badge className="bg-green-100 text-green-800">جديد</Badge>}
                {product.discount > 0 && (
                  <Badge className="bg-red-100 text-red-800">تخفيض {product.discount}%</Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star}
                      className={`w-5 h-5 ${star <= product.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold">{product.rating}</span>
                <span className="text-gray-600">({product.reviews} تقييم)</span>
              </div>
            </div>

            {/* Price */}
            <div className="border-t border-b py-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl font-bold text-blue-600">
                  {product.price.toLocaleString()} أوقية
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-xl text-gray-500 line-through">
                    {product.originalPrice.toLocaleString()} أوقية
                  </span>
                )}
              </div>
              
              {product.originalPrice > product.price && (
                <p className="text-green-600 font-medium">
                  وفر {(product.originalPrice - product.price).toLocaleString()} أوقية
                </p>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-medium">الكمية:</span>
                <div className="flex items-center border rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="px-4 py-2 border-x min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  size="lg" 
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="w-5 h-5 ml-2" />
                  أضف إلى السلة
                </Button>
                <Button variant="outline" size="lg" className="p-3">
                  <Heart className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="p-3">
                  <Share className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Product Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Truck className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">شحن مجاني</p>
                  <p className="text-sm text-gray-600">للطلبات فوق 1000 أوقية</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Shield className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">ضمان الجودة</p>
                  <p className="text-sm text-gray-600">منتج أصلي 100%</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <RotateCcw className="w-6 h-6 text-orange-600" />
                <div>
                  <p className="font-medium text-gray-900">إرجاع مجاني</p>
                  <p className="text-sm text-gray-600">خلال 7 أيام</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="description">الوصف</TabsTrigger>
              <TabsTrigger value="specifications">المواصفات</TabsTrigger>
              <TabsTrigger value="reviews">التقييمات</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">وصف المنتج</h3>
                  <p className="text-gray-700 leading-relaxed">
                    هذا المنتج عالي الجودة يوفر أفضل تجربة للمستخدم. تم تصميمه بعناية فائقة ليلبي جميع احتياجاتك.
                    يتميز بالمتانة والأداء الممتاز، مما يجعله خياراً مثالياً للاستخدام اليومي.
                  </p>
                  <ul className="mt-4 space-y-2">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span>جودة عالية ومتانة فائقة</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span>سهل الاستخدام والصيانة</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span>ضمان الشركة المصنعة</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="specifications" className="mt-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">المواصفات التقنية</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b">
                        <span className="font-medium">الوزن</span>
                        <span className="text-gray-600">500 جرام</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="font-medium">الأبعاد</span>
                        <span className="text-gray-600">20 × 15 × 10 سم</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="font-medium">اللون</span>
                        <span className="text-gray-600">متعدد الألوان</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b">
                        <span className="font-medium">المادة</span>
                        <span className="text-gray-600">بلاستيك عالي الجودة</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="font-medium">بلد المنشأ</span>
                        <span className="text-gray-600">الصين</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="font-medium">الضمان</span>
                        <span className="text-gray-600">سنة واحدة</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">تقييمات العملاء</h3>
                  <div className="space-y-6">
                    <div className="border-b pb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="font-semibold text-blue-600">أ</span>
                        </div>
                        <div>
                          <p className="font-semibold">أحمد محمد</p>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        منتج ممتاز وجودة عالية. أنصح به بشدة. وصل في الوقت المحدد وبحالة ممتازة.
                      </p>
                    </div>
                    
                    <div className="border-b pb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="font-semibold text-green-600">ف</span>
                        </div>
                        <div>
                          <p className="font-semibold">فاطمة علي</p>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4].map((star) => (
                              <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                            <Star className="w-4 h-4 text-gray-300" />
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        المنتج جيد ولكن التغليف يحتاج تحسين. بشكل عام راضية عن الشراء.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;