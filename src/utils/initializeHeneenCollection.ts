import { ProductService } from '@/services/productService';

export const initializeHeneenCollection = () => {
  // Check if Heneen Collection already exists
  const existingCollections = ProductService.getAllCollections();
  const heneenExists = existingCollections.find(c => c.name === 'Heneen Collection');
  
  if (!heneenExists) {
    // Create the Heneen Collection
    const heneenCollection = ProductService.createCollection(
      'Heneen Collection',
      'Exquisite custom-sized pieces crafted to perfection. Every body is unique, and our Heneen Collection ensures each piece is tailored to your exact measurements for the perfect fit.',
      // Optional: Add an image URL if you have one
      undefined
    );
    
    console.log('Heneen Collection created:', heneenCollection);
    return heneenCollection;
  } else {
    console.log('Heneen Collection already exists');
    return heneenExists;
  }
};

// Get the Heneen Collection ID for routing
export const getHeneenCollectionId = (): string | null => {
  const collections = ProductService.getAllCollections();
  const heneenCollection = collections.find(c => c.name === 'Heneen Collection');
  return heneenCollection?.id || null;
};