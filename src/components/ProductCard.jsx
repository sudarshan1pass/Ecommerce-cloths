import { Heart, Star, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, onClick }) => {
  const { favorites, toggleFavorite, addToCart } = useCart();
  const isFavorite = favorites.includes(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const defaultSize = product.size && product.size.length > 0 ? product.size[0] : null;
    const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0] : null;
    addToCart(product, defaultSize, defaultColor);
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div
      onClick={onClick}
      className="group product-card bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
    >
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={product.image_url || 'https://via.placeholder.com/400x500?text=Product'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {product.is_new && (
          <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
            NEW
          </span>
        )}

        {discount > 0 && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
            -{discount}%
          </span>
        )}

        <button
          onClick={handleToggleFavorite}
          className={`absolute top-3 right-3 ${discount > 0 ? 'top-12' : ''} p-2 rounded-full bg-white shadow-md hover:scale-110 transition-transform ${
            isFavorite ? 'text-red-500' : 'text-gray-600'
          }`}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 px-6 py-2 bg-gray-900 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2 hover:bg-gray-800"
        >
          <ShoppingBag size={16} />
          Add to Cart
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-2 mb-1">
          {product.rating > 0 && (
            <div className="flex items-center gap-1">
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <span className="text-sm text-gray-600">
                {product.rating.toFixed(1)} ({product.reviews_count})
              </span>
            </div>
          )}
          {product.brand && (
            <span className="text-xs text-gray-500">{product.brand}</span>
          )}
        </div>

        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.original_price && (
            <span className="text-sm text-gray-500 line-through">
              ${product.original_price.toFixed(2)}
            </span>
          )}
        </div>

        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-1 mt-2">
            {product.colors.slice(0, 4).map((color, index) => (
              <div
                key={index}
                className="w-5 h-5 rounded-full border-2 border-gray-200"
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-gray-500 self-center ml-1">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
