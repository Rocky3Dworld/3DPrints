export interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  category: 'keychain' | 'figurine';
  customizable: boolean;
  features: string[];
  price?: string; // Optional price field for future use
}

// Easy-to-update product catalog
// To add new products: Add new objects to this array
// To modify existing products: Update the respective object
// To add new categories: Update the category type above and add products with new category
export const products: Product[] = [
  // Keychains
  {
    id: 1,
    name: "Custom Name Keychains",
    description: "Personalized keychains with your name or text in various fonts and colors.",
    image: "https://images.pexels.com/photos/1670187/pexels-photo-1670187.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "keychain",
    customizable: true,
    features: ["Multiple fonts", "Various colors", "Durable PLA material", "Custom text"]
  },
  {
    id: 2,
    name: "Logo Keychains",
    description: "Professional keychains featuring your business logo or custom design.",
    image: "https://images.pexels.com/photos/1629236/pexels-photo-1629236.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "keychain",
    customizable: true,
    features: ["Logo printing", "High detail", "Business ready", "Bulk orders"]
  },
  {
    id: 3,
    name: "Gaming Keychains",
    description: "Custom keychains inspired by popular games and characters.",
    image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "keychain",
    customizable: true,
    features: ["Game inspired", "Character designs", "Collectible quality", "Multiple sizes"]
  },
  
  // Figurines
  {
    id: 4,
    name: "Custom Character Figurines",
    description: "Detailed figurines of your favorite characters or custom designs.",
    image: "https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "figurine",
    customizable: true,
    features: ["High detail", "Multiple scales", "Custom poses", "Hand-painted option"]
  },
  {
    id: 5,
    name: "Miniature Figurines",
    description: "Small-scale figurines perfect for tabletop gaming and collecting.",
    image: "https://images.pexels.com/photos/1040473/pexels-photo-1040473.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "figurine",
    customizable: true,
    features: ["Tabletop ready", "Various scales", "Gaming compatible", "Custom bases"]
  },
  {
    id: 6,
    name: "Decorative Figurines",
    description: "Beautiful decorative pieces for home and office display.",
    image: "https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "figurine",
    customizable: true,
    features: ["Display quality", "Premium materials", "Custom designs", "Gift ready"]
  }
];

export const getProductsByCategory = (category: 'keychain' | 'figurine') => {
  return products.filter(product => product.category === category);
};

// Helper function to get all available categories
export const getAvailableCategories = () => {
  const categories = [...new Set(products.map(product => product.category))];
  return categories;
};

// Helper function to get product by ID
export const getProductById = (id: number) => {
  return products.find(product => product.id === id);
};