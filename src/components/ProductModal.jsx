import { useState } from 'react';
import { X, Heart, Star, Minus, Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductModal = ({ product, onClose }) => {
  const { favorites, toggleFavorite, addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(
    product.size && product.size.length > 0 ? product.size[0] : null
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0 ? product.colors[0] : null
  );
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const isFavorite = favorites.includes(product.id);

  const handleAddToCart = async () => {
    const success = await addToCart(product, selectedSize, selectedColor, quantity);
    if (success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }
  };

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={onClose}
      />

      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
              <div className="space-y-4">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={product.image_url || 'https://via.placeholder.com/400x500'}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.is_new && (
                    <span className="absolute top-4 left-4 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      NEW
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      -{discount}%
                    </span>
                  )}
                </div>

                {product.images && product.images.length > 0 && (
                  <div className="grid grid-cols-4 gap-2">
                    {product.images.slice(0, 4).map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`${product.name} ${index + 1}`}
                        className="aspect-square rounded-lg object-cover cursor-pointer hover:opacity-75 transition-opacity"
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  {product.brand && (
                    <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
                  )}
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h2>

                  <div className="flex items-center gap-4 mb-4">
                    {product.rating > 0 && (
                      <div className="flex items-center gap-1">
                        <Star size={18} className="text-yellow-400 fill-yellow-400" />
                        <span className="font-medium">
                          {product.rating.toFixed(1)}
                        </span>
                        <span className="text-gray-600">
                          ({product.reviews_count} reviews)
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl font-bold text-gray-900">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.original_price && (
                      <>
                        <span className="text-xl text-gray-500 line-through">
                          ${product.original_price.toFixed(2)}
                        </span>
                        <span className="text-sm text-red-600 font-semibold">
                          Save {discount}%
                        </span>
                      </>
                    )}
                  </div>

                  {product.description && (
                    <p className="text-gray-600 leading-relaxed">
                      {product.description}
                    </p>
                  )}
                </div>

                {product.colors && product.colors.length > 0 && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">
                      Color: <span className="font-normal">{selectedColor}</span>
                    </label>
                    <div className="flex gap-2">
                      {product.colors.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`w-10 h-10 rounded-full border-2 transition-all ${
                            selectedColor === color
                              ? 'border-gray-900 ring-2 ring-gray-900 ring-offset-2'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                          style={{ backgroundColor: color.toLowerCase() }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {product.size && product.size.length > 0 && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">
                      Size: <span className="font-normal">{selectedSize}</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {product.size.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-6 py-2 border-2 rounded-md font-medium transition-all ${
                            selectedSize === size
                              ? 'border-gray-900 bg-gray-900 text-white'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Quantity
                  </label>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border-2 border-gray-300 rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-3 hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={18} />
                      </button>
                      <span className="px-6 font-semibold">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-3 hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={18} />
                      </button>
                    </div>

                    {product.stock > 0 && (
                      <span className="text-sm text-green-600 font-medium">
                        {product.stock} in stock
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 btn-primary flex items-center justify-center gap-2"
                    disabled={showSuccess}
                  >
                    {showSuccess ? (
                      <>
                        <Check size={20} />
                        Added to Cart
                      </>
                    ) : (
                      'Add to Cart'
                    )}
                  </button>

                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`p-3 border-2 rounded-lg transition-all ${
                      isFavorite
                        ? 'border-red-500 text-red-500 bg-red-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <Heart size={24} fill={isFavorite ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {product.tags && product.tags.length > 0 && (
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductModal;
