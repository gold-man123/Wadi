// Mock data for Wadirim e-commerce marketplace

export const categories = [
  {
    id: 1,
    name: "موادغذائية",
    nameEn: "Food Products", 
    icon: "🥘",
    subcategories: [
      { id: 11, name: "محلات الجملة", nameEn: "Wholesale Stores" },
      { id: 12, name: "نصف الجملة و التقسيط", nameEn: "Semi-wholesale & Installment" },
      { id: 13, name: "مصانع", nameEn: "Factories" },
      { id: 14, name: "مخابز و حلويات", nameEn: "Bakeries & Sweets" },
      { id: 15, name: "لحوم و سمك", nameEn: "Meat & Fish" }
    ]
  },
  {
    id: 2,
    name: "مركبات", 
    nameEn: "Vehicles",
    icon: "🚗",
    subcategories: [
      { id: 21, name: "البيع", nameEn: "Sales" },
      { id: 22, name: "التأجير", nameEn: "Rental" },
      { id: 23, name: "قطع غيار", nameEn: "Spare Parts" },
      { id: 24, name: "نقل - توصيل", nameEn: "Transportation" },
      { id: 25, name: "تعليم السياقة", nameEn: "Driving Instruction" }
    ]
  },
  {
    id: 3,
    name: "الوسائط المتعددة",
    nameEn: "Multimedia", 
    icon: "📱",
    subcategories: [
      { id: 31, name: "تلفزيونات-كاميرات-صوتيات", nameEn: "TVs-Cameras-Audio" },
      { id: 32, name: "كوميوترات و ملحقات", nameEn: "Computers & Accessories" },
      { id: 33, name: "هواتف و ملحقات", nameEn: "Phones & Accessories" }
    ]
  },
  {
    id: 4,
    name: "نساء-رجال-أطفال",
    nameEn: "Fashion",
    icon: "👗", 
    subcategories: [
      { id: 41, name: "ملابس - أحذية - حقائب", nameEn: "Clothing-Shoes-Bags" },
      { id: 42, name: "مستحضرات التجميل", nameEn: "Cosmetics" },
      { id: 43, name: "زينة-مجوهرات-عطور", nameEn: "Accessories-Jewelry-Fragrances" }
    ]
  },
  {
    id: 5,
    name: "مطاعم و سياحة",
    nameEn: "Restaurants & Tourism",
    icon: "🍴",
    subcategories: [
      { id: 51, name: "مطاعم - حفلات", nameEn: "Restaurants-Events" },
      { id: 52, name: "شقق-فنادق-خدمات", nameEn: "Apartments-Hotels-Services" },
      { id: 53, name: "اسفار - تذاكر", nameEn: "Travel-Tickets" }
    ]
  }
];

export const products = [
  {
    id: 1,
    name: "مناديل اطفال",
    nameEn: "Baby Wipes",
    price: 720,
    originalPrice: 900,
    discount: 20,
    image: "/api/placeholder/300/300",
    category: "موادغذائية",
    store: {
      id: 1,
      name: "shourava",
      nameAr: "شورافا"
    },
    rating: 4.5,
    reviews: 23,
    inStock: true,
    isNew: false,
    isFeatured: true
  },
  {
    id: 2,
    name: "vore",
    nameEn: "Vore Product", 
    price: 4000,
    originalPrice: 4800,
    discount: 17,
    image: "/api/placeholder/300/300",
    category: "الوسائط المتعددة",
    store: {
      id: 2,
      name: "NNEJAH", 
      nameAr: "النجاح"
    },
    rating: 4.2,
    reviews: 15,
    inStock: true,
    isNew: true,
    isFeatured: true
  },
  {
    id: 3,
    name: "serire",
    nameEn: "Serire",
    price: 600,
    originalPrice: 700,
    discount: 14,
    image: "/api/placeholder/300/300", 
    category: "نساء-رجال-أطفال",
    store: {
      id: 2,
      name: "NNEJAH",
      nameAr: "النجاح"
    },
    rating: 4.0,
    reviews: 8,
    inStock: true,
    isNew: false,
    isFeatured: true
  },
  {
    id: 4,
    name: "clim west pool",
    nameEn: "West Pool AC",
    price: 11000,
    originalPrice: 11200,
    discount: 2,
    image: "/api/placeholder/300/300",
    category: "تجهيزات المنازل", 
    store: {
      id: 2,
      name: "NNEJAH",
      nameAr: "النجاح"
    },
    rating: 4.8,
    reviews: 31,
    inStock: true,
    isNew: false,
    isFeatured: true
  },
  {
    id: 5,
    name: "Toyota Corolla LE 2016",
    nameEn: "Toyota Corolla LE 2016",
    price: 390000,
    originalPrice: 410000,
    discount: 5,
    image: "/api/placeholder/300/300",
    category: "مركبات",
    store: {
      id: 3,
      name: "Nkc Auto Comand",
      nameAr: "إن كي سي للسيارات"
    },
    rating: 4.6,
    reviews: 12,
    inStock: true,
    isNew: true,
    isFeatured: false
  }
];

export const stores = [
  {
    id: 1,
    name: "shourava",
    nameAr: "شورافا",
    description: "متجر لبيع المنتجات الغذائية والمواد الاستهلاكية",
    logo: "/api/placeholder/100/100",
    rating: 4.3,
    reviews: 156,
    products: 45,
    location: "نواكشوط، موريتانيا",
    phone: "+222 123 456 789",
    email: "info@shourava.mr"
  },
  {
    id: 2,
    name: "NNEJAH", 
    nameAr: "النجاح",
    description: "متجر متخصص في الإلكترونيات والأجهزة المنزلية",
    logo: "/api/placeholder/100/100",
    rating: 4.5,
    reviews: 203,
    products: 78,
    location: "نواكشوط، موريتانيا",
    phone: "+222 234 567 890",
    email: "contact@nnejah.mr"
  },
  {
    id: 3,
    name: "Nkc Auto Comand",
    nameAr: "إن كي سي للسيارات",
    description: "وكالة لبيع وشراء السيارات المستعملة والجديدة",
    logo: "/api/placeholder/100/100", 
    rating: 4.1,
    reviews: 89,
    products: 23,
    location: "نواكشوط، موريتانيا",
    phone: "+222 345 678 901",
    email: "sales@nkcauto.mr"
  }
];

export const banners = [
  {
    id: 1,
    title: "عروض خاصة على المنتجات الغذائية",
    subtitle: "تخفيضات تصل إلى 50%",
    image: "/api/placeholder/1200/400",
    link: "/categories/food"
  },
  {
    id: 2,
    title: "أحدث الهواتف الذكية",
    subtitle: "تقنية متطورة بأسعار مناسبة",
    image: "/api/placeholder/1200/400", 
    link: "/categories/electronics"
  },
  {
    id: 3,
    title: "ملابس عصرية للجميع",
    subtitle: "أزياء حديثة لكل المواسم",
    image: "/api/placeholder/1200/400",
    link: "/categories/fashion"
  }
];

export const userRoles = {
  CUSTOMER: 'customer',
  MERCHANT: 'merchant', 
  ADMIN: 'admin'
};

export const orderStatuses = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

export const paymentMethods = [
  { id: 1, name: "Bankily", nameAr: "بانكيلي", icon: "💳" },
  { id: 2, name: "SEDAD", nameAr: "سداد", icon: "💰" },
  { id: 3, name: "الدفع عند الاستلام", nameAr: "الدفع عند الاستلام", icon: "💵" },
  { id: 4, name: "حوالة مصرفية", nameAr: "حوالة مصرفية", icon: "🏦" }
];

export const mockOrders = [
  {
    id: "ORD-001",
    customerId: 1,
    products: [
      { productId: 1, quantity: 2, price: 720 },
      { productId: 3, quantity: 1, price: 600 }
    ],
    total: 2040,
    status: orderStatuses.PENDING,
    paymentMethod: paymentMethods[0],
    shippingAddress: {
      name: "أحمد محمد",
      phone: "+222 123 456 789",
      address: "حي الرياض، شارع الوحدة، نواكشوط",
      city: "نواكشوط",
      country: "موريتانيا"
    },
    createdAt: new Date('2024-01-15'),
    estimatedDelivery: new Date('2024-01-20')
  }
];