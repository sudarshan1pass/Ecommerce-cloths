const Hero = ({ onCategoryChange }) => {
  return (
    <div className="relative bg-gradient-to-r from-gray-50 to-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-semibold">
                New Season Collection
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Discover Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">
                Perfect Style
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Explore our latest collection of premium fashion for women, men, and children. Quality meets style.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => onCategoryChange('women')}
                className="btn-primary"
              >
                Shop Women
              </button>
              <button
                onClick={() => onCategoryChange('men')}
                className="btn-secondary"
              >
                Shop Men
              </button>
              <button
                onClick={() => onCategoryChange('children')}
                className="btn-secondary"
              >
                Shop Kids
              </button>
            </div>

            <div className="flex gap-8 pt-6">
              <div>
                <div className="text-3xl font-bold text-gray-900">1000+</div>
                <div className="text-sm text-gray-600">Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Brands</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Fashion"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
                <img
                  src="https://images.pexels.com/photos/1336873/pexels-photo-1336873.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Fashion"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Fashion"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
                <img
                  src="https://images.pexels.com/photos/1537635/pexels-photo-1537635.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Fashion"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-50 blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400 rounded-full opacity-50 blur-3xl" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
    </div>
  );
};

export default Hero;
