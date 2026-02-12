import { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { supabase } from './lib/supabase';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    loadProducts();
  }, [category]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      let query = supabase.from('products').select('*');

      if (category !== 'all' && category !== 'sale') {
        query = query.eq('category', category);
      } else if (category === 'sale') {
        query = query.not('original_price', 'is', null);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white flex flex-col">
        <Header
          onCategoryChange={handleCategoryChange}
          onCartOpen={() => setCartOpen(true)}
        />

        <main className="flex-1">
          {category === 'all' && <Hero onCategoryChange={handleCategoryChange} />}

          <ProductGrid
            products={products}
            loading={loading}
            category={category}
          />
        </main>

        <Footer />

        <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  );
}

export default App;
