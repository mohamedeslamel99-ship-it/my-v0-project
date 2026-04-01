-- Create tables for electronics store

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE SET NULL,
  image_url VARCHAR(500),
  stock INT DEFAULT 0,
  sku VARCHAR(100) UNIQUE,
  rating DECIMAL(3, 2) DEFAULT 0,
  reviews_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255),
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  postal_code VARCHAR(20),
  country VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email VARCHAR(255) NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  payment_status VARCHAR(50) DEFAULT 'pending',
  stripe_payment_intent_id VARCHAR(255),
  shipping_address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_orders_user_email ON orders(user_email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);

-- Insert sample categories
INSERT INTO categories (name, description) VALUES
('Laptops', 'High-performance laptops for work and gaming'),
('Smartphones', 'Latest smartphones with advanced features'),
('Tablets', 'Portable tablet devices'),
('Headphones', 'Audio devices and headphones'),
('Cameras', 'Digital cameras and photography equipment'),
('Smartwatches', 'Wearable smart devices');

-- Insert sample products
INSERT INTO products (name, description, price, category_id, image_url, stock, sku, rating, reviews_count) VALUES
('MacBook Pro 16', 'Powerful laptop with M3 Pro chip, 16GB RAM, 512GB SSD', 2499.99, (SELECT id FROM categories WHERE name = 'Laptops' LIMIT 1), 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop', 15, 'MBP16-M3', 4.8, 342),
('Dell XPS 15', 'Premium laptop with Intel i7, 32GB RAM, RTX 4090', 1999.99, (SELECT id FROM categories WHERE name = 'Laptops' LIMIT 1), 'https://images.unsplash.com/photo-1588872657840-90a06bb5fe56?w=500&h=500&fit=crop', 8, 'DELL-XPS15', 4.7, 256),
('ThinkPad X1', 'Business-grade laptop with Intel i7, 16GB RAM', 1299.99, (SELECT id FROM categories WHERE name = 'Laptops' LIMIT 1), 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop', 12, 'THINK-X1', 4.6, 189),

('iPhone 15 Pro', 'Latest Apple smartphone with A17 chip, 256GB', 999.99, (SELECT id FROM categories WHERE name = 'Smartphones' LIMIT 1), 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=500&h=500&fit=crop', 20, 'IPH15P-256', 4.9, 512),
('Samsung Galaxy S24', 'Flagship Android phone with Snapdragon 8 Gen 3', 899.99, (SELECT id FROM categories WHERE name = 'Smartphones' LIMIT 1), 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=500&h=500&fit=crop', 18, 'SAM-S24', 4.8, 445),
('Google Pixel 8', 'AI-powered smartphone with Tensor G3', 799.99, (SELECT id FROM categories WHERE name = 'Smartphones' LIMIT 1), 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=500&h=500&fit=crop', 25, 'PIXEL8', 4.7, 378),

('iPad Pro 12.9', 'Premium tablet with M2 chip, 256GB, WiFi+Cellular', 1099.99, (SELECT id FROM categories WHERE name = 'Tablets' LIMIT 1), 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop', 10, 'IPAD-PRO129', 4.8, 267),
('Samsung Galaxy Tab S9', 'AMOLED tablet with Snapdragon 8 Gen 2', 699.99, (SELECT id FROM categories WHERE name = 'Tablets' LIMIT 1), 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop', 14, 'SAMTAB-S9', 4.6, 198),

('Sony WH-1000XM5', 'Premium noise-canceling headphones', 399.99, (SELECT id FROM categories WHERE name = 'Headphones' LIMIT 1), 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop', 22, 'SONY-XM5', 4.9, 654),
('Bose QuietComfort', 'Comfortable over-ear headphones with ANC', 349.99, (SELECT id FROM categories WHERE name = 'Headphones' LIMIT 1), 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop', 18, 'BOSE-QC', 4.7, 423),
('Apple AirPods Pro', 'Wireless earbuds with active noise cancellation', 249.99, (SELECT id FROM categories WHERE name = 'Headphones' LIMIT 1), 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop', 30, 'APP-AIRPRO', 4.8, 821),

('Canon EOS R6', 'Professional mirrorless camera, 20MP', 2499.99, (SELECT id FROM categories WHERE name = 'Cameras' LIMIT 1), 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&h=500&fit=crop', 5, 'CANON-R6', 4.9, 156),
('Sony A7IV', 'Full-frame camera with 61MP sensor', 1998.00, (SELECT id FROM categories WHERE name = 'Cameras' LIMIT 1), 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&h=500&fit=crop', 7, 'SONY-A7IV', 4.8, 134),

('Apple Watch Ultra', 'Premium smartwatch with advanced features', 799.99, (SELECT id FROM categories WHERE name = 'Smartwatches' LIMIT 1), 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop', 12, 'APPW-ULTRA', 4.8, 289),
('Samsung Galaxy Watch 6', 'AMOLED smartwatch with Wear OS', 299.99, (SELECT id FROM categories WHERE name = 'Smartwatches' LIMIT 1), 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop', 16, 'SAMW-6', 4.6, 201);
