import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Separator } from '../components/ui/separator';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-16 h-16 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">سلة التسوق فارغة</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              لم تقم بإضافة أي منتجات إلى سلة التسوق بعد. ابدأ بتصفح منتجاتنا المميزة
            </p>
            <Link to="/products">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                <ArrowLeft className="ml-2 w-5 h-5" />
                تصفح المنتجات
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Link to="/products" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            متابعة التسوق
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">سلة التسوق</h1>
          <p className="text-gray-600">لديك {cart.length} منتج في السلة</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">المنتجات</h2>
              <Button 
                variant="outline" 
                size="sm"
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 ml-2" />
                مسح السلة
              </Button>
            </div>

            {cart.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link to={`/stores/${item.store.id}`}>
                            <p className="text-sm text-blue-600 hover:underline mb-1">
                              {item.store.nameAr}
                            </p>
                          </Link>
                          <Link to={`/products/${item.id}`}>
                            <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                              {item.name}
                            </h3>
                          </Link>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-600 p-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border rounded-lg">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              className="p-2 hover:bg-gray-100"
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="px-4 py-2 border-x min-w-[3rem] text-center">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-gray-100"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="text-left">
                          <p className="text-lg font-bold text-gray-900">
                            {(item.price * item.quantity).toLocaleString()} أوقية
                          </p>
                          <p className="text-sm text-gray-500">
                            {item.price.toLocaleString()} أوقية × {item.quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">ملخص الطلب</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">المجموع الفرعي</span>
                    <span>{getCartTotal().toLocaleString()} أوقية</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">الشحن</span>
                    <span className="text-green-600">مجاني</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">الضريبة</span>
                    <span>0 أوقية</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span>المجموع الكلي</span>
                    <span>{getCartTotal().toLocaleString()} أوقية</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3"
                    onClick={handleCheckout}
                  >
                    متابعة الدفع
                  </Button>
                  
                  {!isAuthenticated && (
                    <p className="text-sm text-gray-500 text-center">
                      سيتم توجيهك لتسجيل الدخول أولاً
                    </p>
                  )}
                </div>

                {/* Shipping Info */}
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <div className="text-sm">
                    <p className="font-medium text-green-800 mb-1">شحن مجاني</p>
                    <p className="text-green-600">
                      للطلبات فوق 1000 أوقية داخل نواكشوط
                    </p>
                  </div>
                </div>

                {/* Continue Shopping */}
                <div className="mt-4">
                  <Link to="/products">
                    <Button variant="outline" className="w-full">
                      متابعة التسوق
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recommended Products Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">منتجات قد تعجبك</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* This would be populated with recommended products */}
            <div className="text-center text-gray-500 col-span-full py-8">
              سيتم عرض منتجات مقترحة هنا
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;