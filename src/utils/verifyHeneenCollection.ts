import { ProductService } from '@/services/productService';

export const verifyHeneenCollection = () => {
  console.log('=== Heneen Collection Verification ===');
  
  // Get all collections
  const allCollections = ProductService.getAllCollections();
  console.log('Total collections:', allCollections.length);
  
  // Find Heneen Collection
  const heneenCollection = allCollections.find(c => c.name === 'Heneen Collection');
  
  if (heneenCollection) {
    console.log('✅ Heneen Collection found!');
    console.log('Collection ID:', heneenCollection.id);
    console.log('Collection Name:', heneenCollection.name);
    console.log('Collection Description:', heneenCollection.description);
    console.log('Collection URL:', `/collection/${heneenCollection.id}`);
    
    // Check products in this collection
    const products = ProductService.getProductsByCollection(heneenCollection.id);
    console.log('Products in Heneen Collection:', products.length);
    
    return {
      success: true,
      collection: heneenCollection,
      productsCount: products.length,
      url: `/collection/${heneenCollection.id}`
    };
  } else {
    console.log('❌ Heneen Collection not found!');
    console.log('Available collections:');
    allCollections.forEach(c => console.log(`- ${c.name} (${c.id})`));
    
    return {
      success: false,
      collection: null,
      productsCount: 0,
      url: null
    };
  }
};