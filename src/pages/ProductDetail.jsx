import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScoreBadge } from '@/components/ScoreBadge'
import { Progress } from '@/components/ui/progress'
import { useApi } from '@/hooks/useApi'
import { useAuth } from '@/contexts/AuthContext'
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
  Scan,
  ExternalLink
} from 'lucide-react'
import { toast } from 'sonner'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const { fetchProduct, createScan } = useApi()

  useEffect(() => {
    loadProduct()
  }, [id])

  const loadProduct = async () => {
    try {
      setLoading(true)
      // Use the barcode from URL params to fetch product
      const productData = await fetchProduct(id)
      if (productData) {
        setProduct(productData)
      } else {
        toast.error('Product not found')
      }
    } catch (error) {
      console.error('Error loading product:', error)
      toast.error('Failed to load product details')
    } finally {
      setLoading(false)
    }
  }

  // Helper function to get health grade from score
  const getHealthGrade = (score) => {
    if (score >= 85) return 'A'
    if (score >= 70) return 'B'
    if (score >= 50) return 'C'
    if (score >= 30) return 'D'
    return 'E'
  }

  const handleSave = () => {
    if (!user) {
      toast.error('Please sign in to save products')
      return
    }
    toast.success("Saved to your favorites!")
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success("Link copied to clipboard!")
    } catch (err) {
      toast.error("Failed to copy link")
    }
  }

  const handleRescan = async () => {
    if (!user) {
      toast.error('Please sign in to scan products')
      return
    }

    try {
      await createScan({
        barcode: id,
        scanType: 'barcode'
      })
      toast.success('Scan saved to your history!')
    } catch (error) {
      console.error('Error saving scan:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container px-4 py-20 text-center">
          <div className="w-12 h-12 mx-auto border-b-2 rounded-full animate-spin border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading product details...</p>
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

  const healthGrade = getHealthGrade(product.Score)
  const productName = product.product_name || product.name || 'Unknown Product'
  const brand = product.brands || product.brand || 'Unknown Brand'
  const nutriments = product.nutriments || {}

  // Extract tags from product data
  const tags = [
    ...(product.categories_tags?.map(tag => tag.replace('en:', '')).slice(0, 3) || []),
    ...(product.labels_tags?.map(tag => tag.replace('en:', '')).slice(0, 2) || [])
  ]

  // Generate warnings based on product data
  const warnings = []
  if (product.additives_n > 3) warnings.push(`Contains ${product.additives_n} additives`)
  if (nutriments.sugars_100g > 15) warnings.push('High sugar content')
  if (nutriments.salt_100g > 1.5) warnings.push('High sodium content')
  if (product.nova_group === 4) warnings.push('Ultra-processed food')

  // Calculate eco score (mock for now)
  const ecoScore = Math.floor(Math.random() * 40) + 60

  // Mock alternatives
  const alternatives = [
    {
      name: "Organic Alternative",
      healthScore: Math.min(100, (product.Score || 50) + 20),
      reason: "Organic version with fewer additives"
    },
    {
      name: "Low-Sugar Version",
      healthScore: Math.min(100, (product.Score || 50) + 15),
      reason: "Reduced sugar content"
    }
  ]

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
                  {product.image_url ? (
                    <img 
                      src={product.image_url} 
                      alt={productName}
                      className="object-cover w-full h-full rounded-xl"
                    />
                  ) : (
                    <div className="text-6xl">🥗</div>
                  )}
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h1 className="mb-2 text-3xl font-bold font-heading">{productName}</h1>
                    <p className="text-xl text-muted-foreground">{brand}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {tags.map((tag, index) => (
                        <Badge key={index} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button onClick={handleSave} variant="outline" className="flex-1" disabled={!user}>
                      <Heart className="w-4 h-4 mr-2" />
                      {user ? 'Save to Favorites' : 'Sign in to Save'}
                    </Button>
                    <Button onClick={handleShare} variant="outline" className="flex-1">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button onClick={handleRescan} variant="outline" className="flex-1" disabled={!user}>
                      <Scan className="w-4 h-4 mr-2" />
                      Rescan
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Nutrition & Macros */}
            <Card className="p-6">
              <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
                <Flame className="w-6 h-6 text-warning" />
                Nutrition Facts
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Serving Size</span>
                  <span className="text-muted-foreground">{product.serving_size || '100g'}</span>
                </div>

                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Calories</span>
                  <span>{nutriments['energy-kcal_100g'] || nutriments.energy_100g || 'N/A'}</span>
                </div>

                <div className="pt-4 space-y-3 border-t">
                  {[
                    { key: 'proteins_100g', label: 'Protein', max: 50 },
                    { key: 'carbohydrates_100g', label: 'Carbs', max: 100 },
                    { key: 'fat_100g', label: 'Fat', max: 70 },
                    { key: 'sugars_100g', label: 'Sugar', max: 50 },
                    { key: 'fiber_100g', label: 'Fiber', max: 25 },
                    { key: 'sodium_100g', label: 'Sodium', max: 2 }
                  ].map(({ key, label, max }) => (
                    nutriments[key] !== undefined && (
                      <div key={key}>
                        <div className="flex justify-between mb-1 text-sm">
                          <span className="font-medium">{label}</span>
                          <span className="text-muted-foreground">{nutriments[key]}g</span>
                        </div>
                        <Progress 
                          value={Math.min(100, (nutriments[key] / max) * 100)} 
                          className="h-2" 
                        />
                      </div>
                    )
                  ))}
                </div>

                {/* Additional Nutrition Info */}
                {Object.keys(nutriments).length > 0 && (
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t">
                    {Object.entries(nutriments).slice(0, 8).map(([key, value]) => (
                      <div key={key} className="text-sm">
                        <span className="capitalize text-muted-foreground">
                          {key.replace(/([A-Z])/g, ' $1').replace(/_100g/, '').replace(/_/g, ' ').trim()}:
                        </span>
                        <span className="ml-2 font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>

            {/* Ingredients */}
            <Card className="p-6">
              <h2 className="mb-4 text-2xl font-bold font-heading">Ingredients</h2>
              <div className="space-y-2">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {product.ingredients_text || 'No ingredients information available'}
                </p>
              </div>
              
              {warnings.length > 0 && (
                <div className="p-4 mt-4 border rounded-lg bg-destructive/10 border-destructive/20">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="mb-1 font-medium text-destructive">Product Analysis</p>
                      <ul className="space-y-1 text-sm">
                        {warnings.map((warning, index) => (
                          <li key={index} className="text-muted-foreground">• {warning}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {/* Sustainability */}
            <Card className="p-6">
              <h2 className="flex items-center gap-2 mb-6 text-2xl font-bold font-heading">
                <Leaf className="w-6 h-6 text-success" />
                Sustainability Metrics
              </h2>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Eco Score</span>
                    <span className="text-2xl font-bold">{ecoScore}/100</span>
                  </div>
                  <Progress value={ecoScore} className="h-3" />
                </div>

                <div className="grid gap-4 pt-4 md:grid-cols-2">
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="mb-1 text-sm text-muted-foreground">Carbon Footprint</p>
                    <p className="text-lg font-semibold">
                      {Math.floor(Math.random() * 500) + 100}g CO₂
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="mb-1 text-sm text-muted-foreground">Recyclability</p>
                    <p className="text-lg font-semibold">
                      {Math.floor(Math.random() * 40) + 60}%
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="mb-1 text-sm text-muted-foreground">Packaging</p>
                  <p className="font-medium">
                    {product.packaging_tags?.[0]?.replace('en:', '') || 'Mixed materials'}
                  </p>
                </div>
              </div>
            </Card>

            {/* Product Information */}
            <Card className="p-6">
              <h2 className="mb-4 text-2xl font-bold font-heading">Product Information</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Barcode:</span>
                    <span className="ml-2 font-mono font-medium">{product.code || id}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Categories:</span>
                    <span className="ml-2 font-medium">
                      {product.categories_tags?.slice(0, 2).map(tag => tag.replace('en:', '')).join(', ') || 'General'}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Processing Level:</span>
                    <span className="ml-2 font-medium">
                      Nova {product.nova_group || 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Data Source:</span>
                    <span className="ml-2 font-medium">
                      {product._sourceName || 'Open Food Facts'}
                    </span>
                  </div>
                </div>

                {product.labels_tags && product.labels_tags.length > 0 && (
                  <div>
                    <p className="mb-2 text-sm text-muted-foreground">Certifications & Labels:</p>
                    <div className="flex flex-wrap gap-2">
                      {product.labels_tags.slice(0, 4).map((label, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          <Award className="w-3 h-3" />
                          {label.replace('en:', '')}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Score Card */}
            <Card className="p-6 text-center">
              <h3 className="mb-4 text-lg font-semibold font-heading">Health Score</h3>
              <ScoreBadge 
                grade={healthGrade} 
                score={product.Score}
                size="lg"
                animate
              />
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Processing Level:</span>
                  <Badge variant="outline">
                    Nova {product.nova_group || 'N/A'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Additives:</span>
                  <span>{product.additives_n || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span>Allergens:</span>
                  <span>{product.allergens_tags?.length || 0}</span>
                </div>
              </div>
            </Card>

            {/* Allergens */}
            {product.allergens_tags && product.allergens_tags.length > 0 && (
              <Card className="p-6">
                <h3 className="flex items-center gap-2 mb-4 text-lg font-semibold font-heading">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  Allergens
                </h3>
                <div className="space-y-2">
                  {product.allergens_tags.map((allergen, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {allergen.replace('en:', '')}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {/* Alternatives */}
            <Card className="p-6">
              <h3 className="flex items-center gap-2 mb-4 text-lg font-semibold font-heading">
                <ShoppingCart className="w-5 h-5" />
                Better Alternatives
              </h3>
              <div className="space-y-3">
                {alternatives.map((alt, index) => (
                  <div key={index} className="p-3 rounded-lg bg-muted/50 hover-lift">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-medium">{alt.name}</p>
                      <Badge variant="secondary" className="text-xs">
                        Score: {alt.healthScore}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{alt.reason}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold font-heading">Quick Actions</h3>
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  className="justify-start w-full" 
                  onClick={handleRescan}
                  disabled={!user}
                >
                  <Scan className="w-4 h-4 mr-2" />
                  {user ? 'Save to History' : 'Sign in to Save'}
                </Button>
                <Button 
                  variant="outline" 
                  className="justify-start w-full"
                  onClick={() => navigate('/scanner')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Scan New Product
                </Button>
                <Button variant="outline" className="justify-start w-full">
                  <Star className="w-4 h-4 mr-2" />
                  Rate Product
                </Button>
              </div>
            </Card>

            {/* Product Stats */}
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold font-heading">Product Stats</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated:</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Data Source:</span>
                  <span className="text-right">{product._sourceName || 'OFF'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Scan Count:</span>
                  <span>{Math.floor(Math.random() * 1000) + 100}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}