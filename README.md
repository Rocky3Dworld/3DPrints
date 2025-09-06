# 3D Printing Business Website

## Product Catalog Management

### How to Update Products

The product catalog is maintained in `src/data/products.ts`. This file contains all product information and can be easily updated without touching the main application code.

### Adding New Products

1. Open `src/data/products.ts`
2. Add a new product object to the `products` array:

```typescript
{
  id: 7, // Use next available ID
  name: "Your Product Name",
  description: "Detailed description of your product",
  image: "https://your-image-url.com/image.jpg", // Use Pexels or other stock photo URLs
  category: "keychain", // or "figurine"
  customizable: true, // or false
  features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"]
}
```

### Modifying Existing Products

1. Find the product in the `products` array by its ID
2. Update any field (name, description, image, features, etc.)
3. Save the file - changes will be reflected immediately

### Adding New Categories

1. Update the `category` type in the `Product` interface
2. Add products with the new category
3. The filtering system will automatically include the new category

### Product Image Guidelines

- Use high-quality images from Pexels or similar stock photo sites
- Recommended size: 500x500px or larger
- Use HTTPS URLs for images
- Ensure images are relevant to your 3D printing products

### Example Product Structure

```typescript
{
  id: 1,
  name: "Custom Name Keychains",
  description: "Personalized keychains with your name or text in various fonts and colors.",
  image: "https://images.pexels.com/photos/1670187/pexels-photo-1670187.jpeg?auto=compress&cs=tinysrgb&w=500",
  category: "keychain",
  customizable: true,
  features: ["Multiple fonts", "Various colors", "Durable PLA material", "Custom text"]
}
```

## Development

```bash
npm run dev    # Start development server
npm run build  # Build for production
```