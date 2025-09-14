import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, ShoppingCart, Eye, Heart, Filter, Grid3X3, List } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useCart } from '../context/CartContext';
import { products, categories } from '../mockData';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const { addToCart } = useCart();
  const [sortBy, setSortBy] = useState('latest');
  const [viewMode, setViewMode] = useState('grid');

  // Find category info
  const categoryInfo = categories.flatMap(cat => 
    cat.subcategories.filter(sub => sub.id === parseInt(categoryId))
  )[0];

  // Filter products by category
  const categoryProducts = products.filter(product => {
    // This is a simplified filter - in real app, you'd have proper category relationships
    return true; // For demo, show all products
  });

  const sortedProducts = [...categoryProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'latest':
      default:
        return b.id - a.id;
    }
  });

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {categoryInfo?.name || 'فئة المنتجات'}
          </h1>
          <p className="text-gray-600">
            تصفح {sortedProducts.length} منتج في هذه الفئة
          </p>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="ترتيب حسب" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">الأحدث</SelectItem>
                <SelectItem value="price-low">السعر: من الأقل للأعلى</SelectItem>
                <SelectItem value="price-high">السعر: من الأعلى للأقل</SelectItem>
                <SelectItem value="rating">التقييم</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none"
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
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
                  <p className="text-sm text-blue-600 hover:underline mb-1">
                    {product.store.nameAr}
                  </p>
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
          <div className="space-y-4">
            {sortedProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden">
                <div className="flex">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-48 h-32 object-cover flex-shrink-0"
                  />
                  <CardContent className="flex-1 p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm text-blue-600 hover:underline mb-1">
                          {product.store.nameAr}
                        </p>
                        <h3 className="font-semibold text-gray-800 hover:text-blue-600 transition-colors text-lg">
                          {product.name}
                        </h3>
                      </div>
                      {product.discount > 0 && (
                        <Badge className="discount-badge">
                          -{product.discount}%
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">
                        {product.rating} ({product.reviews} تقييم)
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="price-current text-xl font-bold">
                          {product.price.toLocaleString()} أوقية
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="price-original text-lg mr-3">
                            {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleAddToCart(product)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <ShoppingCart className="w-4 h-4 ml-2" />
                          أضف للسلة
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        )}

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد منتجات</h3>
            <p className="text-gray-600">لم نجد منتجات في هذه الفئة حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;