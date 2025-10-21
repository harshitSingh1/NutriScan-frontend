// src/utils/productMapper.js
export function mapProductData(productData) {
  if (!productData) return null;

  // Handle both backend API and Open Food Facts data structure
  const product = {
    id: productData.id || productData.code || productData._id,
    barcode: productData.barcode || productData.code,
    name: productData.name || productData.product_name || 'Unknown Product',
    brand: productData.brand || productData.brands || 'Unknown Brand',
    image_url: productData.image_url || productData.image_front_url,
    category: productData.category || productData.categories || 'General',
    ingredients: productData.ingredients || productData.ingredients_text || '',
    allergens: productData.allergens || productData.allergens_tags || [],
    tags: productData.tags || generateTags(productData),
    calories: productData.calories || productData.nutriments?.['energy-kcal'] || 0,
    healthGrade: productData.healthGrade || calculateHealthGrade(productData),
    healthScore: productData.healthScore || calculateHealthScore(productData),
    ecoScore: productData.ecoScore || calculateEcoScore(productData),
    nutriments: productData.nutriments || {},
    servingSize: productData.serving_size || '100g',
    warnings: productData.warnings || generateWarnings(productData),
  };

  // Add nutrition facts
  if (productData.nutriments) {
    product.macros = {
      protein: productData.nutriments.protein || 0,
      carbohydrates: productData.nutriments.carbohydrates || 0,
      fat: productData.nutriments.fat || 0,
      sugar: productData.nutriments.sugars || 0,
      fiber: productData.nutriments.fiber || 0,
      sodium: productData.nutriments.sodium || 0,
    };

    product.micronutrients = {
      calcium: productData.nutriments.calcium || '0mg',
      iron: productData.nutriments.iron || '0mg',
      potassium: productData.nutriments.potassium || '0mg',
      vitaminA: productData.nutriments['vitamin-a'] || '0mg',
      vitaminC: productData.nutriments['vitamin-c'] || '0mg',
      vitaminD: productData.nutriments['vitamin-d'] || '0mg',
    };
  }

  // Add sustainability metrics
  product.sustainabilityMetrics = {
    carbonFootprint: calculateCarbonFootprint(productData),
    recyclability: calculateRecyclability(productData),
    packaging: productData.packaging || 'Unknown',
  };

  // Add alternatives if available
  product.alternatives = generateAlternatives(productData);

  return product;
}

function calculateHealthGrade(productData) {
  const score = calculateHealthScore(productData);
  if (score >= 80) return 'A';
  if (score >= 60) return 'B';
  if (score >= 40) return 'C';
  if (score >= 20) return 'D';
  return 'E';
}

function calculateHealthScore(productData) {
  let score = 100;
  const nutriments = productData.nutriments || {};
  
  // Nutritional scoring based on common health guidelines
  if (nutriments.sugars > 15) score -= 25;
  else if (nutriments.sugars > 10) score -= 15;
  else if (nutriments.sugars > 5) score -= 10;

  if (nutriments['saturated-fat'] > 5) score -= 20;
  else if (nutriments['saturated-fat'] > 3) score -= 10;

  if (nutriments.sodium > 0.5) score -= 15;
  else if (nutriments.sodium > 0.2) score -= 8;

  // Positive points for good nutrients
  if (nutriments.protein > 8) score += 15;
  else if (nutriments.protein > 5) score += 10;

  if (nutriments.fiber > 4) score += 15;
  else if (nutriments.fiber > 2) score += 8;

  // Bonus for organic/healthy categories
  if (productData.labels?.includes('organic')) score += 10;
  if (productData.categories_tags?.includes('en:whole-foods')) score += 5;

  return Math.max(0, Math.min(100, Math.round(score)));
}

function calculateEcoScore(productData) {
  let score = 50;

  // Packaging points
  if (productData.packaging?.includes('recyclable')) score += 15;
  if (productData.packaging?.includes('biodegradable')) score += 20;

  // Certification points
  if (productData.labels?.includes('organic')) score += 15;
  if (productData.labels?.includes('fair-trade')) score += 10;
  if (productData.labels?.includes('rainforest-alliance')) score += 10;

  // Category points
  if (productData.categories_tags?.includes('en:vegetarian')) score += 5;
  if (productData.categories_tags?.includes('en:vegan')) score += 10;
  if (productData.categories_tags?.includes('en:local')) score += 8;

  return Math.min(100, score);
}

function calculateCarbonFootprint(productData) {
  // Simplified carbon footprint calculation
  const baseFootprint = 2.5; // kg CO2 per kg product
  
  let footprint = baseFootprint;
  
  // Adjust based on product type
  if (productData.categories_tags?.includes('en:meats')) footprint *= 3;
  if (productData.categories_tags?.includes('en:dairy')) footprint *= 1.5;
  if (productData.categories_tags?.includes('en:fruits')) footprint *= 0.7;
  if (productData.categories_tags?.includes('en:vegetables')) footprint *= 0.5;
  
  // Local products have lower footprint
  if (productData.labels?.includes('local')) footprint *= 0.8;
  
  return `${footprint.toFixed(1)}kg CO2`;
}

function calculateRecyclability(productData) {
  // Simplified recyclability score
  let score = 50;
  
  if (productData.packaging?.includes('glass')) score = 90;
  if (productData.packaging?.includes('paper')) score = 85;
  if (productData.packaging?.includes('cardboard')) score = 80;
  if (productData.packaging?.includes('metal')) score = 75;
  if (productData.packaging?.includes('plastic')) score = 30;
  if (productData.packaging?.includes('mixed')) score = 20;
  
  return score;
}

function generateTags(productData) {
  const tags = [];
  
  // Add category tags
  if (productData.categories_tags) {
    tags.push(...productData.categories_tags
      .map(cat => cat.replace('en:', '').replace(/-/g, ' '))
      .slice(0, 3)
    );
  }
  
  // Add label tags
  if (productData.labels) {
    tags.push(...productData.labels.split(',').slice(0, 2));
  }
  
  // Add nutritional tags
  const nutriments = productData.nutriments || {};
  if (nutriments.protein > 10) tags.push('High Protein');
  if (nutriments.fiber > 5) tags.push('High Fiber');
  if (nutriments.sugars < 5) tags.push('Low Sugar');
  if (nutriments.fat < 3) tags.push('Low Fat');
  
  return tags.slice(0, 6);
}

function generateWarnings(productData) {
  const warnings = [];
  const nutriments = productData.nutriments || {};
  
  if (nutriments.sugars > 10) warnings.push('High sugar content');
  if (nutriments['saturated-fat'] > 5) warnings.push('High saturated fat');
  if (nutriments.sodium > 0.5) warnings.push('High sodium content');
  if (productData.allergens_tags?.length > 0) {
    warnings.push(`Contains: ${productData.allergens_tags.map(a => a.replace('en:', '')).join(', ')}`);
  }
  
  return warnings;
}

function generateAlternatives(productData) {
  // This would typically come from your backend
  // For now, return some generic alternatives
  return [
    {
      name: "Organic Alternative",
      healthScore: Math.min(100, (productData.healthScore || 50) + 20),
      reason: "Organic version with fewer additives"
    },
    {
      name: "Low-Sugar Version", 
      healthScore: Math.min(100, (productData.healthScore || 50) + 15),
      reason: "Reduced sugar content"
    },
    {
      name: "Plant-Based Alternative",
      healthScore: Math.min(100, (productData.healthScore || 50) + 25),
      reason: "Plant-based with better sustainability"
    }
  ];
}