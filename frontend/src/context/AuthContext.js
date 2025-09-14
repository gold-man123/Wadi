import React, { createContext, useContext, useState, useEffect } from 'react';
import { userRoles } from '../mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock user data
  const mockUsers = [
    {
      id: 1,
      name: 'أحمد محمد',
      email: 'ahmed@example.com',
      role: userRoles.CUSTOMER,
      phone: '+222 123 456 789',
      avatar: '/api/placeholder/100/100'
    },
    {
      id: 2,
      name: 'فاطمة علي',
      email: 'fatima@example.com', 
      role: userRoles.MERCHANT,
      phone: '+222 234 567 890',
      avatar: '/api/placeholder/100/100',
      storeId: 1
    },
    {
      id: 3,
      name: 'المدير العام',
      email: 'admin@wadirim.com',
      role: userRoles.ADMIN,
      phone: '+222 345 678 901',
      avatar: '/api/placeholder/100/100'
    }
  ];

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('wadirim_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock login - check against mock users
      const foundUser = mockUsers.find(u => u.email === email);
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('wadirim_user', JSON.stringify(foundUser));
        return { success: true, user: foundUser };
      } else {
        return { success: false, error: 'بيانات الدخول غير صحيحة' };
      }
    } catch (error) {
      return { success: false, error: 'حدث خطأ أثناء تسجيل الدخول' };
    }
  };

  const register = async (userData) => {
    try {
      // Mock registration
      const newUser = {
        id: mockUsers.length + 1,
        ...userData,
        avatar: '/api/placeholder/100/100'
      };
      
      mockUsers.push(newUser);
      setUser(newUser);
      localStorage.setItem('wadirim_user', JSON.stringify(newUser));
      
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: 'حدث خطأ أثناء إنشاء الحساب' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('wadirim_user');
  };

  const updateProfile = async (updatedData) => {
    try {
      const updatedUser = { ...user, ...updatedData };
      setUser(updatedUser);
      localStorage.setItem('wadirim_user', JSON.stringify(updatedUser));
      return { success: true, user: updatedUser };
    } catch (error) {
      return { success: false, error: 'حدث خطأ أثناء تحديث الملف الشخصي' };
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isCustomer: user?.role === userRoles.CUSTOMER,
    isMerchant: user?.role === userRoles.MERCHANT,
    isAdmin: user?.role === userRoles.ADMIN
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};