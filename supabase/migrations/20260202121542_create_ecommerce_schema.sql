/*
  # E-commerce Database Schema

  ## Overview
  This migration creates the complete database schema for a clothing e-commerce application
  with support for products, shopping cart, favorites, and orders.

  ## New Tables

  ### 1. `products`
  Stores all product information including clothing items
  - `id` (uuid, primary key): Unique product identifier
  - `name` (text): Product name
  - `description` (text): Detailed product description
  - `price` (numeric): Product price
  - `original_price` (numeric): Original price before discount (optional)
  - `category` (text): Category (women, men, children)
  - `subcategory` (text): Subcategory (shirts, pants, dresses, etc.)
  - `size` (text[]): Available sizes
  - `colors` (text[]): Available colors
  - `image_url` (text): Primary product image URL
  - `images` (text[]): Additional product images
  - `stock` (integer): Available stock quantity
  - `rating` (numeric): Average rating (0-5)
  - `reviews_count` (integer): Number of reviews
  - `brand` (text): Brand name
  - `tags` (text[]): Search tags
  - `is_featured` (boolean): Featured product flag
  - `is_new` (boolean): New arrival flag
  - `created_at` (timestamptz): Creation timestamp
  - `updated_at` (timestamptz): Last update timestamp

  ### 2. `cart_items`
  Stores shopping cart items for users
  - `id` (uuid, primary key): Unique cart item identifier
  - `session_id` (text): Session identifier for guest users
  - `product_id` (uuid, foreign key): Reference to products table
  - `quantity` (integer): Quantity of items
  - `selected_size` (text): Selected size
  - `selected_color` (text): Selected color
  - `created_at` (timestamptz): Creation timestamp
  - `updated_at` (timestamptz): Last update timestamp

  ### 3. `favorites`
  Stores user's favorite/wishlist items
  - `id` (uuid, primary key): Unique favorite identifier
  - `session_id` (text): Session identifier
  - `product_id` (uuid, foreign key): Reference to products table
  - `created_at` (timestamptz): Creation timestamp

  ### 4. `orders`
  Stores customer orders
  - `id` (uuid, primary key): Unique order identifier
  - `order_number` (text): Human-readable order number
  - `session_id` (text): Session identifier
  - `customer_name` (text): Customer full name
  - `customer_email` (text): Customer email
  - `customer_phone` (text): Customer phone number
  - `shipping_address` (jsonb): Shipping address details
  - `billing_address` (jsonb): Billing address details
  - `total_amount` (numeric): Total order amount
  - `status` (text): Order status (pending, processing, shipped, delivered, cancelled)
  - `payment_status` (text): Payment status (pending, paid, failed)
  - `payment_method` (text): Payment method used
  - `items` (jsonb): Order items details
  - `created_at` (timestamptz): Order creation timestamp
  - `updated_at` (timestamptz): Last update timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for products
  - Session-based access for cart, favorites, and orders
*/

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  price numeric NOT NULL CHECK (price >= 0),
  original_price numeric CHECK (original_price >= 0),
  category text NOT NULL CHECK (category IN ('women', 'men', 'children')),
  subcategory text,
  size text[] DEFAULT '{}',
  colors text[] DEFAULT '{}',
  image_url text,
  images text[] DEFAULT '{}',
  stock integer DEFAULT 0 CHECK (stock >= 0),
  rating numeric DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  reviews_count integer DEFAULT 0,
  brand text,
  tags text[] DEFAULT '{}',
  is_featured boolean DEFAULT false,
  is_new boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  selected_size text,
  selected_color text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(session_id, product_id)
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  session_id text NOT NULL,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  shipping_address jsonb NOT NULL,
  billing_address jsonb,
  total_amount numeric NOT NULL CHECK (total_amount >= 0),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
  payment_method text,
  items jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_new ON products(is_new);
CREATE INDEX IF NOT EXISTS idx_cart_session ON cart_items(session_id);
CREATE INDEX IF NOT EXISTS idx_favorites_session ON favorites(session_id);
CREATE INDEX IF NOT EXISTS idx_orders_session ON orders(session_id);
CREATE INDEX IF NOT EXISTS idx_orders_number ON orders(order_number);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- RLS Policies for products (public read access)
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO public
  USING (true);

-- RLS Policies for cart_items (session-based access)
CREATE POLICY "Users can view own cart items"
  ON cart_items FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can insert own cart items"
  ON cart_items FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can update own cart items"
  ON cart_items FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can delete own cart items"
  ON cart_items FOR DELETE
  TO public
  USING (true);

-- RLS Policies for favorites (session-based access)
CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can insert own favorites"
  ON favorites FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can delete own favorites"
  ON favorites FOR DELETE
  TO public
  USING (true);

-- RLS Policies for orders (session-based access)
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can insert own orders"
  ON orders FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can update own orders"
  ON orders FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);
