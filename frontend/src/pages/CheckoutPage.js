import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, Phone, User, ShoppingBag, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Separator } from '../components/ui/separator';
import { Textarea } from '../components/ui/textarea';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/use-toast';
import { paymentMethods } from '../mockData';

const CheckoutPage = () => {
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: 'نواكشوط',
    notes: ''
  });
  const [selectedPayment, setSelectedPayment] = useState(paymentMethods[0].id);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setShippingInfo(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validateForm = () => {
    if (!shippingInfo.fullName.trim()) {
      toast({
        title: "خطأ في النموذج",
        description: "الرجاء إدخال الاسم الكامل",
        variant: "destructive"
      });
      return false;
    }

    if (!shippingInfo.phone.trim()) {
      toast({
        title: "خطأ في النموذج",
        description: "الرجاء إدخال رقم الهاتف",
        variant: "destructive"
      });
      return false;
    }

    if (!shippingInfo.address.trim()) {
      toast({
        title: "خطأ في النموذج",
        description: "الرجاء إدخال العنوان",
        variant: "destructive"
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsProcessing(true);

    try {
      // Simulate order processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock order creation
      const order = {
        id: `ORD-${Date.now()}`,
        items: cart,
        total: getCartTotal(),
        shipping: shippingInfo,
        paymentMethod: paymentMethods.find(pm => pm.id === selectedPayment),
        status: 'pending',
        createdAt: new Date()
      };

      // Save order to localStorage (mock)
      const orders = JSON.parse(localStorage.getItem('wadirim_orders') || '[]');
      orders.push(order);
      localStorage.setItem('wadirim_orders', JSON.stringify(orders));

      // Clear cart
      clearCart();

      toast({
        title: "تم تأكيد الطلب بنجاح",
        description: `رقم الطلب: ${order.id}`,
      });

      navigate(`/order-success/${order.id}`);
    } catch (error) {
      toast({
        title: "خطأ في معالجة الطلب",
        description: "حدث خطأ أثناء معالجة طلبك. الرجاء المحاولة مرة أخرى",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const selectedPaymentMethod = paymentMethods.find(pm => pm.id === selectedPayment);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">إتمام الطلب</h1>
          <p className="text-gray-600">املأ البيانات لإتمام عملية الشراء</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Shipping & Payment Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    معلومات الشحن
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">الاسم الكامل</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={shippingInfo.fullName}
                        onChange={handleInputChange}
                        placeholder="أدخل اسمك الكامل"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">رقم الهاتف</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={shippingInfo.phone}
                        onChange={handleInputChange}
                        placeholder="+222 XX XX XX XX"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">العنوان التفصيلي</Label>
                    <Textarea
                      id="address"
                      name="address"
                      value={shippingInfo.address}
                      onChange={handleInputChange}
                      placeholder="أدخل عنوانك بالتفصيل (الحي، الشارع، رقم المنزل)"
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">المدينة</Label>
                    <Input
                      id="city"
                      name="city"
                      value={shippingInfo.city}
                      onChange={handleInputChange}
                      placeholder="المدينة"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">ملاحظات إضافية (اختياري)</Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={shippingInfo.notes}
                      onChange={handleInputChange}
                      placeholder="أي ملاحظات خاصة بالطلب أو التوصيل"
                      rows={2}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    طريقة الدفع
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={selectedPayment.toString()}
                    onValueChange={(value) => setSelectedPayment(parseInt(value))}
                    className="space-y-3"
                  >
                    {paymentMethods.map((method) => (
                      <div key={method.id} className="flex items-center space-x-2 space-x-reverse p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                        <RadioGroupItem value={method.id.toString()} id={`payment-${method.id}`} />
                        <div className="flex items-center gap-3 flex-1">
                          <span className="text-2xl">{method.icon}</span>
                          <div>
                            <Label htmlFor={`payment-${method.id}`} className="font-medium cursor-pointer">
                              {method.nameAr}
                            </Label>
                            {method.id === 3 && (
                              <p className="text-sm text-gray-500">ادفع نقداً عند استلام الطلب</p>
                            )}
                            {method.id === 4 && (
                              <p className="text-sm text-gray-500">تحويل بنكي مباشر</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>

                  {/* Payment Instructions */}
                  {selectedPayment !== 3 && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2">تعليمات الدفع</h4>
                      <p className="text-sm text-blue-700">
                        {selectedPayment === 1 && "سيتم توجيهك لتطبيق بانكيلي لإكمال عملية الدفع"}
                        {selectedPayment === 2 && "سيتم توجيهك لبوابة سداد لإكمال عملية الدفع"}
                        {selectedPayment === 4 && "ستتلقى تفاصيل الحساب البنكي عبر رسالة نصية"}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    ملخص الطلب
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Order Items */}
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between items-start">
                        <div className="flex gap-3">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div>
                            <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                            <p className="text-xs text-gray-500">الكمية: {item.quantity}</p>
                          </div>
                        </div>
                        <p className="font-medium">
                          {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Totals */}
                  <div className="space-y-2">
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
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>المجموع الكلي</span>
                    <span>{getCartTotal().toLocaleString()} أوقية</span>
                  </div>

                  {/* Submit Button */}
                  <Button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      'جارٍ معالجة الطلب...'
                    ) : (
                      <>
                        <CheckCircle className="ml-2 w-5 h-5" />
                        تأكيد الطلب
                      </>
                    )}
                  </Button>

                  <div className="text-xs text-gray-500 text-center">
                    بالنقر على "تأكيد الطلب" فإنك توافق على{' '}
                    <a href="/terms" className="text-blue-600 hover:underline">الشروط والأحكام</a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;