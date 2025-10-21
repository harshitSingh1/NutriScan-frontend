// src/components/ProductCard.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { ScoreBadge } from './ScoreBadge'
import { ExternalLink } from 'lucide-react'

export function ProductCard({ product, compact = false }) {
  if (compact) {
    return (
      <Card className="p-4 hover-lift">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold truncate">{product.name}</h3>
            <p className="text-xs truncate text-muted-foreground">{product.brand}</p>
          </div>
          <ScoreBadge grade={product.healthGrade} size="sm" />
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {product.tags.slice(0, 2).map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <Button asChild size="sm" className="w-full">
          <Link to={`/product/${product.id}`}>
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
              <h3 className="mb-1 text-xl font-semibold font-heading">{product.name}</h3>
              <p className="mb-2 text-muted-foreground">{product.brand}</p>
            </div>
            <ScoreBadge grade={product.healthGrade} score={product.healthScore} />
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {product.tags.map((tag, index) => (
              <Badge key={index} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Eco Score:</span>
              <span className="ml-2 font-semibold">{product.ecoScore}/100</span>
            </div>
            <div>
              <span className="text-muted-foreground">Calories:</span>
              <span className="ml-2 font-semibold">{product.calories}</span>
            </div>
          </div>

          {product.allergens && product.allergens.length > 0 && (
            <div className="mt-3">
              <p className="mb-1 text-sm text-muted-foreground">Allergens:</p>
              <div className="flex flex-wrap gap-1">
                {product.allergens.map((allergen, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {allergen}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        <Button asChild variant="outline" className="flex-1">
          <Link to={`/product/${product.id}`}>View Full Analysis</Link>
        </Button>
      </div>
    </Card>
  )
}