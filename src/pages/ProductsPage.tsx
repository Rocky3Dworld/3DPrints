import React, { useState } from 'react';
import { products, getProductsByCategory, Product } from '../data/products';
import { Heart, Star, MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'keychain' | 'figurine'>('all');
  
  const keychains = getProductsByCategory('keychain');
  const figurines = getProductsByCategory('figurine');
  
  const getCurrentProducts = () => {
    switch (activeCategory) {
      case 'keychain':
        return keychains;
      case 'figurine':
        return figurines;
      default:
        return products;
    }
  };

  const currentProducts = getCurrentProducts();

  const handleOrderClick = () => {
    const message = "Hi! I'm interested in placing an order for custom 3D printed items. Can you help me with the details?";
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/" 
            className="inline-flex items-center space-x-2 text-blue-200 hover:text-white mb-8 transition-colors duration-200"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
          
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Our Products</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Explore our complete range of custom 3D printed products. Each item is crafted with precision 
              and attention to detail to bring your vision to life.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-2 rounded-xl shadow-lg">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                activeCategory === 'all'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              All Products
            </button>
            <button
              onClick={() => setActiveCategory('keychain')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                activeCategory === 'keychain'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Keychains
            </button>
            <button
              onClick={() => setActiveCategory('figurine')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                activeCategory === 'figurine'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Figurines
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} onOrder={handleOrderClick} />
          ))}
        </div>

        {/* Order Notice */}
        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-8 text-white text-center">
          <MessageCircle className="h-12 w-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Ready to Order?</h3>
          <p className="text-lg mb-6 opacity-90">
            For placing orders or custom requests, reach out to us on WhatsApp. 
            We deliver across India with secure packaging.
          </p>
          <button
            onClick={handleOrderClick}
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Contact us on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product, onOrder }: { product: Product; onOrder: () => void }) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
        />
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white transition-colors duration-200"
        >
          <Heart className={`h-5 w-5 ${isLiked ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
        </button>
        {product.customizable && (
          <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            Customizable
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4">{product.description}</p>

        {/* Features */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Features:</h4>
          <div className="flex flex-wrap gap-2">
            {product.features.map((feature, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
          ))}
          <span className="text-sm text-gray-600 ml-2">(4.9/5)</span>
        </div>

        {/* Order Button */}
        <button
          onClick={onOrder}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
        >
          Order via WhatsApp
        </button>
      </div>
    </div>
  );
};

export default ProductsPage;