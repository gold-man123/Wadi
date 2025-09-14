import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">و</span>
              </div>
              <div>
                <h2 className="text-xl font-bold">وادي ريم</h2>
                <p className="text-gray-300 text-sm">للتجارة الإلكترونية</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              منصة وادي ريم هي وجهتك الأولى للتجارة الإلكترونية في موريتانيا. 
              نربط بين التجار والعملاء لتوفير تجربة تسوق مميزة وآمنة.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" size="sm" className="p-2 bg-transparent border-gray-600 hover:bg-blue-600 hover:border-blue-600">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="p-2 bg-transparent border-gray-600 hover:bg-blue-600 hover:border-blue-600">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="p-2 bg-transparent border-gray-600 hover:bg-blue-600 hover:border-blue-600">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="p-2 bg-transparent border-gray-600 hover:bg-blue-600 hover:border-blue-600">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-blue-400 transition-colors">من نحن</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-blue-400 transition-colors">اتصل بنا</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-blue-400 transition-colors">الأسئلة الشائعة</Link></li>
              <li><Link to="/terms" className="text-gray-300 hover:text-blue-400 transition-colors">الشروط والأحكام</Link></li>
              <li><Link to="/privacy" className="text-gray-300 hover:text-blue-400 transition-colors">سياسة الخصوصية</Link></li>
              <li><Link to="/shipping" className="text-gray-300 hover:text-blue-400 transition-colors">سياسة الشحن</Link></li>
            </ul>
          </div>

          {/* Customer service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">خدمة العملاء</h3>
            <ul className="space-y-2">
              <li><Link to="/help" className="text-gray-300 hover:text-blue-400 transition-colors">مركز المساعدة</Link></li>
              <li><Link to="/returns" className="text-gray-300 hover:text-blue-400 transition-colors">الإرجاع والاستبدال</Link></li>
              <li><Link to="/track-order" className="text-gray-300 hover:text-blue-400 transition-colors">تتبع الطلب</Link></li>
              <li><Link to="/become-seller" className="text-gray-300 hover:text-blue-400 transition-colors">كن بائعاً معنا</Link></li>
              <li><Link to="/bulk-orders" className="text-gray-300 hover:text-blue-400 transition-colors">الطلبات بالجملة</Link></li>
              <li><Link to="/gift-cards" className="text-gray-300 hover:text-blue-400 transition-colors">بطاقات الهدايا</Link></li>
            </ul>
          </div>

          {/* Contact info and newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">تواصل معنا</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">+222 123 456 789</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">info@wadirim.mr</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5" />
                <span className="text-gray-300">نواكشوط، موريتانيا</span>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">اشترك في النشرة الإخبارية</h4>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  اشترك
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 وادي ريم للتجارة الإلكترونية. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-gray-400 text-sm">طرق الدفع المتاحة:</span>
              <div className="flex gap-2">
                <div className="w-8 h-5 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-xs text-white font-bold">B</span>
                </div>
                <div className="w-8 h-5 bg-green-600 rounded flex items-center justify-center">
                  <span className="text-xs text-white font-bold">S</span>
                </div>
                <div className="w-8 h-5 bg-gray-600 rounded flex items-center justify-center">
                  <span className="text-xs text-white">💰</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;