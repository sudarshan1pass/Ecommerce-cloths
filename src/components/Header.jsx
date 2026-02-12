import { useState } from 'react';
import { ShoppingCart, Heart, Menu, X, Search, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = ({ onCategoryChange, onCartOpen }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, favorites } = useCart();

  const categories = [
    { name: 'Women', value: 'women' },
    { name: 'Men', value: 'men' },
    { name: 'Children', value: 'children' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="bg-black text-white text-center py-2 px-4 text-sm">
        Free shipping on orders over $50 | New arrivals every week
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <a href="/" className="text-2xl font-bold text-gray-900">
              FASHION<span className="text-primary-600">STORE</span>
            </a>

            <nav className="hidden lg:flex space-x-8">
              <button
                onClick={() => onCategoryChange('all')}
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
              >
                All Products
              </button>
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => onCategoryChange(category.value)}
                  className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                >
                  {category.name}
                </button>
              ))}
              <button
                onClick={() => onCategoryChange('sale')}
                className="text-red-600 hover:text-red-700 font-medium transition-colors"
              >
                Sale
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search size={20} />
            </button>

            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User size={20} />
            </button>

            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <Heart size={20} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              onClick={onCartOpen}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="py-4 border-t border-gray-200">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              autoFocus
            />
          </div>
        )}
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <nav className="px-4 py-4 space-y-3">
            <button
              onClick={() => {
                onCategoryChange('all');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-medium"
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => {
                  onCategoryChange(category.value);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-medium"
              >
                {category.name}
              </button>
            ))}
            <button
              onClick={() => {
                onCategoryChange('sale');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 rounded-md font-medium"
            >
              Sale
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
