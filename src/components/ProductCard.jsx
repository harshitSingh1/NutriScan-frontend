import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { ScoreBadge } from './ScoreBadge'
import { ExternalLink } from 'lucide-react'

export function ProductCard({ product, compact = false }) {
  if (!product) return null;

  // Helper function to get health grade from score
  const getHealthGrade = (score) => {
    if (score >= 85) return 'A'
    if (score >= 70) return 'B'
    if (score >= 50) return 'C'
    if (score >= 30) return 'D'
    return 'E'
  }

  const healthGrade = getHealthGrade(product.Score || product.healthScore)
  const productName = product.product_name || product.name || 'Unknown Product'
  const brand = product.brands || product.brand || 'Unknown Brand'
  
  // Extract tags from product data
  const tags = [
    ...(product.categories_tags?.map(tag => tag.replace('en:', '')) || []).slice(0, 2),
    ...(product.labels_tags?.map(tag => tag.replace('en:', '')) || []).slice(0, 1)
  ]

  if (compact) {
    return (
      <Card className="p-4 hover-lift">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold truncate">{productName}</h3>
            <p className="text-xs truncate text-muted-foreground">{brand}</p>
          </div>
          <ScoreBadge grade={healthGrade} score={product.Score || product.healthScore} size="sm" />
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {tags.slice(0, 2).map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <Button asChild size="sm" className="w-full">
          <Link to={`/product/${product.code || product.id || product.barcode}`}>
            View Details
            <ExternalLink className="w-3 h-3 ml-2" />
          </Link>
        </Button>
      </Card>
    )
  }

  return (
    <Card className="p-6 hover-lift">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="mb-1 text-xl font-semibold font-heading">{productName}</h3>
              <p className="mb-2 text-muted-foreground">{brand}</p>
            </div>
            <ScoreBadge grade={healthGrade} score={product.Score || product.healthScore} />
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Category:</span>
              <span className="ml-2 font-semibold">
                {product.categories_tags?.[0]?.replace('en:', '') || 'General'}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Additives:</span>
              <span className="ml-2 font-semibold">{product.additives_n || 0}</span>
            </div>
          </div>

          {product.allergens_tags && product.allergens_tags.length > 0 && (
            <div className="mt-3">
              <p className="mb-1 text-sm text-muted-foreground">Allergens:</p>
              <div className="flex flex-wrap gap-1">
                {product.allergens_tags.slice(0, 3).map((allergen, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {allergen.replace('en:', '')}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        <Button asChild variant="outline" className="flex-1">
          <Link to={`/product/${product.code || product.id || product.barcode}`}>
            View Full Analysis
          </Link>
        </Button>
      </div>
    </Card>
  )
}