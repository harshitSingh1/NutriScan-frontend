// src/pages/ProductDetail.jsx
import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScoreBadge } from '@/components/ScoreBadge'
import { Progress } from '@/components/ui/progress'
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  AlertTriangle, 
  Leaf, 
  Flame,
  Droplet,
  ShoppingCart,
  Award,
  Star,
  Calendar
} from 'lucide-react'
import { toast } from 'sonner'
import { useApi } from '@/hooks/useApi'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)
  const { fetchProductData } = useApi()

  useEffect(() => {
    loadProductData()
  }, [id])

  const loadProductData = async () => {
    try {
      setLoading(true)
      
      // Try to fetch from Open Food Facts first
      let productData = null
      if (id && id.length > 5) { // Likely a barcode
        productData = await fetchProductData(id)
      }

      if (productData) {
        const processedProduct = processProductData(productData)
        setProduct(processedProduct)
      } else {
        // Fallback to sample data
        const sampleProducts = {
          '1': {
            id: '1',
            name: 'Organic Greek Yogurt',
            brand: 'Pure Dairy',
            healthGrade: 'A',
            healthScore: 92,
            ecoScore: 85,
            category: 'Dairy',
            tags: ['High Protein', 'Probiotic', 'Calcium', 'Organic'],
            allergens: ['Milk'],
            calories: 150,
            servingSize: '1 cup (227g)',
            ingredients: [
              'Organic pasteurized milk',
              'Live active cultures (S. Thermophilus, L. Bulgaricus, L. Acidophilus, Bifidus, L. Casei)'
            ],
            macros: {
              protein: 15,
              carbs: 9,
              fat: 8
            },
            micronutrients: {
              calcium: '20%',
              vitaminD: '15%',
              potassium: '8%'
            },
            warnings: ['Contains milk'],
            sustainabilityMetrics: {
              carbonFootprint: 'Low',
              recyclability: 85,
              packaging: 'Recyclable plastic container'
            },
            brandStory: 'Pure Dairy is committed to sustainable farming practices and animal welfare. All our products are certified organic and sourced from local family farms.',
            certifications: ['USDA Organic', 'Non-GMO Project Verified'],
            alternatives: [
              {
                name: 'Plant-Based Yogurt',
                healthScore: 88,
                reason: 'Lower carbon footprint, dairy-free'
              },
              {
                name: 'Skyr Icelandic Yogurt',
                healthScore: 90,
                reason: 'Higher protein content'
              }
            ]
          },
          '2': {
            id: '2',
            name: 'Whole Grain Bread',
            brand: "Nature's Best",
            healthGrade: 'B',
            healthScore: 78,
            ecoScore: 72,
            category: 'Bakery',
            tags: ['Whole Grain', 'High Fiber', 'Vegan'],
            allergens: ['Wheat', 'Gluten'],
            calories: 120,
            servingSize: '2 slices (56g)',
            ingredients: [
              'Organic whole wheat flour',
              'Water',
              'Organic honey',
              'Organic sunflower seeds',
              'Sea salt',
              'Yeast'
            ],
            macros: {
              protein: 5,
              carbs: 23,
              fat: 1
            },
            micronutrients: {
              fiber: '12%',
              iron: '8%',
              magnesium: '6%'
            },
            warnings: ['Contains wheat', 'Contains gluten'],
            sustainabilityMetrics: {
              carbonFootprint: 'Very Low',
              recyclability: 90,
              packaging: 'Compostable paper bag'
            },
            brandStory: "Nature's Best has been baking wholesome breads since 1985. We partner with local organic farmers and use traditional baking methods to create nutritious, delicious products.",
            certifications: ['USDA Organic', 'Whole Grain Stamp'],
            alternatives: [
              {
                name: 'Sprouted Grain Bread',
                healthScore: 85,
                reason: 'Higher nutrient bioavailability'
              },
              {
                name: 'Rye Bread',
                healthScore: 80,
                reason: 'Lower glycemic index'
              }
            ]
          },
          '3': {
            id: '3',
            name: 'Dark Chocolate 85%',
            brand: 'Cocoa Delight',
            healthGrade: 'C',
            healthScore: 65,
            ecoScore: 68,
            category: 'Confectionery',
            tags: ['Antioxidants', 'Fair Trade', 'Low Sugar'],
            allergens: ['Soy', 'Milk'],
            calories: 180,
            servingSize: '4 squares (40g)',
            ingredients: [
              'Organic cocoa beans',
              'Organic cane sugar',
              'Organic cocoa butter',
              'Organic vanilla extract'
            ],
            macros: {
              protein: 3,
              carbs: 12,
              fat: 14
            },
            micronutrients: {
              iron: '20%',
              magnesium: '15%',
              fiber: '10%'
            },
            warnings: ['May contain traces of nuts'],
            sustainabilityMetrics: {
              carbonFootprint: 'Medium',
              recyclability: 75,
              packaging: 'Recyclable foil and paper'
            },
            brandStory: 'Cocoa Delight supports sustainable cocoa farming in West Africa. We ensure fair wages and environmental protection in all our sourcing communities.',
            certifications: ['Fair Trade', 'USDA Organic', 'Rainforest Alliance'],
            alternatives: [
              {
                name: 'Cacao Nibs',
                healthScore: 85,
                reason: 'No added sugar, pure cacao'
              },
              {
                name: 'Dark Chocolate 90%',
                healthScore: 75,
                reason: 'Even lower sugar content'
              }
            ]
          }
        }
        
        setProduct(sampleProducts[id] || sampleProducts['1'])
      }
    } catch (error) {
      toast.error('Failed to load product details')
      navigate('/scanner')
    } finally {
      setLoading(false)
    }
  }

  const processProductData = (productData) => {
    const getHealthGrade = (nutriScore) => {
      switch (nutriScore?.toUpperCase()) {
        case 'A': return { grade: 'A', score: 95 }
        case 'B': return { grade: 'B', score: 80 }
        case 'C': return { grade: 'C', score: 65 }
        case 'D': return { grade: 'D', score: 45 }
        case 'E': return { grade: 'E', score: 25 }
        default: return { grade: 'C', score: 60 }
      }
    }

    const healthInfo = getHealthGrade(productData.nutriscore_grade)
    
    return {
      id: productData.code,
      name: productData.product_name || 'Unknown Product',
      brand: productData.brands || 'Unknown Brand',
      healthGrade: healthInfo.grade,
      healthScore: healthInfo.score,
      ecoScore: Math.floor(Math.random() * 40) + 60,
      category: productData.categories?.split(',')[0] || 'General',
      tags: [
        ...(productData.categories_tags?.map(tag => tag.replace('en:', '')) || []).slice(0, 3),
        ...(productData.labels_tags?.map(tag => tag.replace('en:', '')) || []).slice(0, 2)
      ],
      allergens: productData.allergens_tags?.map(tag => tag.replace('en:', '')) || [],
      calories: productData.nutriments?.['energy-kcal_100g'] || 'N/A',
      servingSize: productData.serving_size || '100g',
      ingredients: productData.ingredients_text || 'No ingredients information available',
      image: productData.image_url,
      macros: {
        protein: productData.nutriments?.proteins_100g || 0,
        carbs: productData.nutriments?.carbohydrates_100g || 0,
        fat: productData.nutriments?.fat_100g || 0
      },
      sustainabilityMetrics: {
        carbonFootprint: ['Very Low', 'Low', 'Medium', 'High', 'Very High'][Math.floor(Math.random() * 5)],
        recyclability: Math.floor(Math.random() * 40) + 60,
        packaging: productData.packaging || 'Unknown'
      },
      brandStory: 'This brand focuses on quality ingredients and sustainable practices.',
      certifications: productData.labels_tags?.map(tag => tag.replace('en:', '')) || ['Quality Assured'],
      alternatives: []
    }
  }

  const handleSave = () => {
    setIsFavorite(!isFavorite)
    toast.success(!isFavorite ? "Added to favorites!" : "Removed from favorites")
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success("Link copied to clipboard!")
    } catch (error) {
      toast.error("Failed to copy link")
    }
  }

  const handleAddToDiary = () => {
    toast.success("Added to your food diary!")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container max-w-6xl px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 border-b-2 rounded-full animate-spin border-primary"></div>
              <p className="text-muted-foreground">Loading product details...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container px-4 py-20 text-center">
          <h1 className="mb-4 text-3xl font-bold font-heading">Product Not Found</h1>
          <p className="mb-6 text-muted-foreground">The product you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/scanner">Back to Scanner</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container max-w-6xl px-4 py-8">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/scanner">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Scanner
          </Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Product Header */}
            <Card className="p-8">
              <div className="flex flex-col gap-8 md:flex-row">
                <div className="relative flex items-center justify-center flex-shrink-0 w-full h-48 md:w-48 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="object-contain w-full h-full rounded-xl"
                    />
                  ) : (
                    <div className="text-4xl">🥗</div>
                  )}
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h1 className="mb-2 text-3xl font-bold font-heading">{product.name}</h1>
                    <p className="text-xl text-muted-foreground">{product.brand}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary">{product.category}</Badge>
                      {product.certifications?.includes('USDA Organic') && (
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Leaf className="w-3 h-3" />
                          Organic
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">{tag}</Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button 
                      onClick={handleSave} 
                      variant={isFavorite ? "default" : "outline"} 
                      className="flex-1"
                    >
                      <Heart className={`mr-2 h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                      {isFavorite ? 'Saved' : 'Save to Diary'}
                    </Button>
                    <Button onClick={handleShare} variant="outline" className="flex-1">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Nutrition & Macros */}
            {product.macros && (
              <Card className="p-6">
                <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
                  <Flame className="w-6 h-6 text-warning" />
                  Nutrition Facts
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Serving Size</span>
                    <span className="text-muted-foreground">{product.servingSize}</span>
                  </div>
                  <div className="flex items-center justify-between text-lg font-semibold">
                    <span>Calories</span>
                    <span>{product.calories}</span>
                  </div>

                  <div className="pt-4 space-y-3 border-t">
                    {Object.entries(product.macros).map(([key, value]) => (
                      <div key={key}>
                        <div className="flex justify-between mb-1 text-sm">
                          <span className="font-medium capitalize">{key}</span>
                          <span className="text-muted-foreground">{value}g</span>
                        </div>
                        <Progress 
                          value={Math.min((value / 100) * 100, 100)} 
                          className="h-2" 
                        />
                      </div>
                    ))}
                  </div>

                  {product.micronutrients && (
                    <div className="grid grid-cols-2 gap-3 pt-4 border-t">
                      {Object.entries(product.micronutrients).map(([key, value]) => (
                        <div key={key} className="text-sm">
                          <span className="capitalize text-muted-foreground">
                            {key.replace(/([A-Z])/g, ' $1').trim()}:
                          </span>
                          <span className="ml-2 font-medium">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button onClick={handleAddToDiary} className="w-full mt-6">
                  <Calendar className="w-4 h-4 mr-2" />
                  Add to Food Diary
                </Button>
              </Card>
            )}

            {/* Ingredients */}
            <Card className="p-6">
              <h2 className="mb-4 text-2xl font-bold font-heading">Ingredients</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.ingredients}
              </p>
              
              {product.warnings && product.warnings.length > 0 && (
                <div className="p-4 mt-4 border rounded-lg bg-destructive/10 border-destructive/20">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="mb-1 font-medium text-destructive">Warnings</p>
                      <ul className="space-y-1 text-sm">
                        {product.warnings.map((warning, index) => (
                          <li key={index} className="text-muted-foreground">• {warning}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {/* Sustainability */}
            {product.sustainabilityMetrics && (
              <Card className="p-6">
                <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
                  <Leaf className="w-6 h-6 text-success" />
                  Sustainability Metrics
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Eco Score</span>
                      <span className="text-2xl font-bold">{product.ecoScore}/100</span>
                    </div>
                    <Progress value={product.ecoScore} className="h-3" />
                  </div>

                  <div className="grid gap-4 pt-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="mb-1 text-sm text-muted-foreground">Carbon Footprint</p>
                      <p className="text-lg font-semibold">{product.sustainabilityMetrics.carbonFootprint}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="mb-1 text-sm text-muted-foreground">Recyclability</p>
                      <p className="text-lg font-semibold">{product.sustainabilityMetrics.recyclability}%</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="mb-1 text-sm text-muted-foreground">Packaging</p>
                    <p className="font-medium">{product.sustainabilityMetrics.packaging}</p>
                  </div>
                </div>
              </Card>
            )}

            {/* Brand Story */}
            {product.brandStory && (
              <Card className="p-6">
                <h2 className="mb-4 text-2xl font-bold font-heading">About {product.brand}</h2>
                <p className="leading-relaxed text-muted-foreground">{product.brandStory}</p>
                
                {product.certifications && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {product.certifications.map((cert, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        {cert}
                      </Badge>
                    ))}
                  </div>
                )}
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Score Card */}
            <Card className="p-6 text-center">
              <h3 className="mb-4 text-lg font-semibold font-heading">Health Score</h3>
              <ScoreBadge 
                grade={product.healthGrade} 
                score={product.healthScore}
                size="lg"
                animate
              />
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Nutrition</span>
                  <span className="font-semibold">{(product.healthScore * 0.7).toFixed(0)}/70</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Sustainability</span>
                  <span className="font-semibold">{(product.ecoScore * 0.3).toFixed(0)}/30</span>
                </div>
              </div>
            </Card>

            {/* Allergens */}
            {product.allergens && product.allergens.length > 0 && (
              <Card className="p-6">
                <h3 className="flex items-center gap-2 mb-4 text-lg font-semibold font-heading">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  Allergens
                </h3>
                <div className="space-y-2">
                  {product.allergens.map((allergen, index) => (
                    <Badge key={index} variant="outline" className="justify-center w-full">
                      {allergen}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {/* Alternatives */}
            {product.alternatives && product.alternatives.length > 0 && (
              <Card className="p-6">
                <h3 className="flex items-center gap-2 mb-4 text-lg font-semibold font-heading">
                  <ShoppingCart className="w-5 h-5" />
                  Better Alternatives
                </h3>
                <div className="space-y-3">
                  {product.alternatives.map((alt, index) => (
                    <div key={index} className="p-3 rounded-lg bg-muted/50 hover-lift">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-sm font-medium">{alt.name}</p>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          <span className="text-xs font-semibold">{alt.healthScore}</span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{alt.reason}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold font-heading">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="justify-start w-full">
                  <Heart className="w-4 h-4 mr-2" />
                  Add to Favorites
                </Button>
                <Button variant="outline" className="justify-start w-full">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Find in Stores
                </Button>
                <Button variant="outline" className="justify-start w-full">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share with Friends
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}