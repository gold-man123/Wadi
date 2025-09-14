import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, User, Store, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Textarea } from '../components/ui/textarea';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/use-toast';
import { userRoles } from '../mockData';

const RegisterPage = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('type') === 'merchant' ? userRoles.MERCHANT : userRoles.CUSTOMER;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: initialRole,
    storeName: '',
    storeDescription: '',
    businessLicense: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleRoleChange = (value) => {
    setFormData(prev => ({
      ...prev,
      role: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast({
        title: "خطأ في النموذج",
        description: "الرجاء إدخال الاسم الكامل",
        variant: "destructive"
      });
      return false;
    }

    if (!formData.email.trim()) {
      toast({
        title: "خطأ في النموذج", 
        description: "الرجاء إدخال البريد الإلكتروني",
        variant: "destructive"
      });
      return false;
    }

    if (formData.password.length < 6) {
      toast({
        title: "خطأ في النموذج",
        description: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
        variant: "destructive"
      });
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "خطأ في النموذج",
        description: "كلمة المرور وتأكيدها غير متطابقتان",
        variant: "destructive"
      });
      return false;
    }

    if (formData.role === userRoles.MERCHANT) {
      if (!formData.storeName.trim()) {
        toast({
          title: "خطأ في النموذج",
          description: "الرجاء إدخال اسم المتجر",
          variant: "destructive"
        });
        return false;
      }

      if (!formData.storeDescription.trim()) {
        toast({
          title: "خطأ في النموذج",
          description: "الرجاء إدخال وصف المتجر",
          variant: "destructive"
        });
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);

    try {
      const result = await register(formData);
      
      if (result.success) {
        toast({
          title: "تم إنشاء الحساب بنجاح",
          description: `مرحباً بك ${result.user.name}`,
        });
        navigate('/');
      } else {
        toast({
          title: "خطأ في إنشاء الحساب",
          description: result.error,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "خطأ في الشبكة",
        description: "تحقق من اتصالك بالإنترنت وحاول مرة أخرى",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-2xl">
        {/* Back button */}
        <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="w-4 h-4" />
          العودة للرئيسية
        </Link>

        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-2">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">و</span>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              إنشاء حساب جديد
            </CardTitle>
            <p className="text-gray-600 mt-2">
              انضم إلى منصة وادي ريم للتجارة الإلكترونية
            </p>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Account Type Selection */}
              <div className="space-y-3">
                <Label>نوع الحساب</Label>
                <RadioGroup
                  value={formData.role}
                  onValueChange={handleRoleChange}
                  className="flex flex-col space-y-2"
                >
                  <div className="flex items-center space-x-2 space-x-reverse p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value={userRoles.CUSTOMER} id="customer" />
                    <div className="flex items-center gap-3 flex-1">
                      <User className="w-5 h-5 text-blue-600" />
                      <div>
                        <Label htmlFor="customer" className="font-medium cursor-pointer">عميل</Label>
                        <p className="text-sm text-gray-500">للتسوق وشراء المنتجات</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value={userRoles.MERCHANT} id="merchant" />
                    <div className="flex items-center gap-3 flex-1">
                      <Store className="w-5 h-5 text-green-600" />
                      <div>
                        <Label htmlFor="merchant" className="font-medium cursor-pointer">تاجر</Label>
                        <p className="text-sm text-gray-500">لبيع المنتجات وإدارة متجر</p>
                      </div>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">الاسم الكامل</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">رقم الهاتف</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+222 XX XX XX XX"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="أدخل بريدك الإلكتروني"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">كلمة المرور</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="أدخل كلمة المرور"
                      className="pl-12"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute left-2 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="أعد إدخال كلمة المرور"
                      className="pl-12"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute left-2 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Merchant Additional Fields */}
              {formData.role === userRoles.MERCHANT && (
                <div className="space-y-4 p-4 border rounded-lg bg-green-50">
                  <div className="flex items-center gap-2 text-green-700">
                    <Store className="w-5 h-5" />
                    <h3 className="font-semibold">معلومات المتجر</h3>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="storeName">اسم المتجر</Label>
                    <Input
                      id="storeName"
                      name="storeName"
                      type="text"
                      required
                      value={formData.storeName}
                      onChange={handleInputChange}
                      placeholder="أدخل اسم متجرك"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="storeDescription">وصف المتجر</Label>
                    <Textarea
                      id="storeDescription"
                      name="storeDescription"
                      required
                      value={formData.storeDescription}
                      onChange={handleInputChange}
                      placeholder="أدخل وصف مختصر لمتجرك ونوع المنتجات المباعة"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="businessLicense">رقم السجل التجاري (اختياري)</Label>
                    <Input
                      id="businessLicense"
                      name="businessLicense"
                      type="text"
                      value={formData.businessLicense}
                      onChange={handleInputChange}
                      placeholder="أدخل رقم السجل التجاري إن وجد"
                    />
                  </div>
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3"
                disabled={isLoading}
              >
                {isLoading ? 'جارٍ إنشاء الحساب...' : 'إنشاء الحساب'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                لديك حساب بالفعل؟{' '}
                <Link
                  to="/login"
                  className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
                >
                  تسجيل الدخول
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;