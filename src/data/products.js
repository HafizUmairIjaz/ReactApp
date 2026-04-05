export const productsDB = [
  { id: 1, name: "MacBook Pro M3", category: "Laptops", price: 1999, rating: 4.9, stock: 15, description: "Apple's most powerful laptop with M3 chip, 18-hour battery, and Liquid Retina XDR display.", tags: ["apple","laptop","premium","m3"], image: "💻", createdAt: "2024-01-15", featured: true },
  { id: 2, name: "iPhone 15 Pro Max", category: "Phones", price: 1199, rating: 4.8, stock: 30, description: "Titanium design, A17 Pro chip, 48MP camera system with ProRes video capability.", tags: ["apple","phone","titanium","pro"], image: "📱", createdAt: "2024-01-20", featured: true },
  { id: 3, name: "Sony WH-1000XM5", category: "Audio", price: 349, rating: 4.7, stock: 50, description: "Industry-leading noise cancellation with 30-hour battery and multipoint connection.", tags: ["sony","headphones","noise-cancelling","wireless"], image: "🎧", createdAt: "2024-02-01", featured: false },
  { id: 4, name: "Samsung Galaxy S24 Ultra", category: "Phones", price: 1299, rating: 4.6, stock: 25, description: "200MP camera, built-in S Pen, and Galaxy AI features for the ultimate Android experience.", tags: ["samsung","android","ultra","ai"], image: "📱", createdAt: "2024-02-10", featured: true },
  { id: 5, name: "ASUS ROG Zephyrus G16", category: "Laptops", price: 2499, rating: 4.8, stock: 10, description: "RTX 4090 GPU, Intel Core Ultra 9, 240Hz OLED display for extreme gaming performance.", tags: ["asus","gaming","rog","laptop"], image: "💻", createdAt: "2024-02-15", featured: false },
  { id: 6, name: "AirPods Pro 2nd Gen", category: "Audio", price: 249, rating: 4.7, stock: 80, description: "Active noise cancellation, Adaptive Audio, and personalized spatial audio.", tags: ["apple","earbuds","anc","spatial"], image: "🎵", createdAt: "2024-02-20", featured: false },
  { id: 7, name: "Logitech MX Master 3S", category: "Accessories", price: 99, rating: 4.9, stock: 100, description: "Ultra-fast MagSpeed scroll, 8K DPI sensor, works on any surface including glass.", tags: ["logitech","mouse","wireless","productivity"], image: "🖱️", createdAt: "2024-03-01", featured: false },
  { id: 8, name: "PlayStation 5 Pro", category: "Gaming", price: 699, rating: 4.9, stock: 20, description: "8K gaming ready, 4K/120fps, PlayStation Spectral Super Resolution for next-gen visuals.", tags: ["sony","playstation","gaming","console"], image: "🎮", createdAt: "2024-03-10", featured: true },
  { id: 9, name: "Dell UltraSharp 27 4K", category: "Accessories", price: 699, rating: 4.6, stock: 35, description: "27-inch 4K IPS display, 99% sRGB, USB-C 96W charging, perfect color accuracy.", tags: ["dell","monitor","4k","ultrasharp"], image: "🖥️", createdAt: "2024-03-15", featured: false },
  { id: 10, name: "NVIDIA GeForce RTX 4090", category: "Gaming", price: 1599, rating: 5.0, stock: 5, description: "The world's most powerful desktop GPU with 24GB GDDR6X and DLSS 3.5.", tags: ["nvidia","gpu","gaming","4090"], image: "🎮", createdAt: "2024-03-20", featured: true },
  { id: 11, name: "iPad Pro M4", category: "Accessories", price: 1099, rating: 4.8, stock: 40, description: "Ultra Retina XDR OLED display, M4 chip, thinnest Apple product ever made.", tags: ["apple","ipad","tablet","m4"], image: "📱", createdAt: "2024-03-25", featured: false },
  { id: 12, name: "Razer BlackWidow V4", category: "Gaming", price: 189, rating: 4.5, stock: 60, description: "Green mechanical switches, per-key RGB Chroma, programmable macro keys.", tags: ["razer","keyboard","mechanical","rgb"], image: "⌨️", createdAt: "2024-04-01", featured: false },
];

export const CATEGORIES = ['All', 'Laptops', 'Phones', 'Audio', 'Accessories', 'Gaming'];
export const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Top Rated' },
  { value: 'name-asc', label: 'Name A-Z' },
  { value: 'newest', label: 'Newest First' },
];
