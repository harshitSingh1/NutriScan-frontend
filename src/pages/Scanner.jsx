// src/pages/Scanner.jsx
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ProductCard } from '@/components/ProductCard'
import { Scan, Upload, Shuffle, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { useApi } from '@/hooks/useApi'

export default function Scanner() {
  const [scanning, setScanning] = useState(false)
  const [scannedProduct, setScannedProduct] = useState(null)
  const [barcodeInput, setBarcodeInput] = useState('')
  const { fetchProductData, saveProduct } = useApi()

  const processProductData = (productData) => {
    if (!productData) return null

    // Calculate health score based on Nutri-Score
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
      ecoScore: Math.floor(Math.random() * 40) + 60, // Mock eco score
      tags: [
        ...(productData.categories_tags?.map(tag => tag.replace('en:', '')) || []).slice(0, 3),
        ...(productData.labels_tags?.map(tag => tag.replace('en:', '')) || []).slice(0, 2)
      ],
      allergens: productData.allergens_tags?.map(tag => tag.replace('en:', '')) || [],
      calories: productData.nutriments?.['energy-kcal_100g'] || 'N/A',
      ingredients: productData.ingredients_text || 'No ingredients information',
      image: productData.image_url,
      barcode: productData.code
    }
  }

  const handleScan = async (barcode = null) => {
    setScanning(true)
    setScannedProduct(null)

    try {
      let productCode = barcode
      if (!productCode) {
        // Use sample barcodes if no barcode provided
        const sampleBarcodes = [
          '3017620422003', // Nutella
          '7613034626844', // Lindt Chocolate
          '8000500310427', // Barilla Pasta
          '5449000000996', // Coca-Cola
        ]
        productCode = sampleBarcodes[Math.floor(Math.random() * sampleBarcodes.length)]
      }

      const productData = await fetchProductData(productCode)
      
      if (productData) {
        const processedProduct = processProductData(productData)
        setScannedProduct(processedProduct)
        
        // Save to backend
        await saveProduct(processedProduct)
        
        toast.success('Product scanned!', {
          description: `Found: ${processedProduct.name} by ${processedProduct.brand}`
        })
      }
    } catch (error) {
      toast.error('Scan failed', {
        description: 'Please try again or use a different barcode'
      })
    } finally {
      setScanning(false)
    }
  }

  const handleBarcodeSubmit = (e) => {
    e.preventDefault()
    if (barcodeInput.trim()) {
      handleScan(barcodeInput.trim())
      setBarcodeInput('')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="w-full px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="space-y-4 text-center">
              <h1 className="text-4xl font-bold md:text-5xl font-heading">
                Smart Product Scanner
              </h1>
              <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
                Scan any barcode or upload a product label to get instant health and sustainability insights
              </p>
            </div>

            {/* Scanner Interface */}
            <Card className="p-8 md:p-12">
              <div className="space-y-6">
                {/* Mock Camera View */}
                <div className="relative flex items-center justify-center overflow-hidden aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl">
                  {scanning ? (
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <Loader2 className="w-16 h-16 text-primary animate-spin" />
                        <div className="absolute inset-0 scan-ripple bg-primary" />
                      </div>
                      <p className="text-lg font-medium animate-pulse">Scanning product...</p>
                    </div>
                  ) : (
                    <div className="space-y-4 text-center">
                      <Scan className="w-20 h-20 mx-auto text-muted-foreground" />
                      <p className="text-muted-foreground">Ready to scan</p>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="grid gap-4 md:grid-cols-3">
                  <Button
                    onClick={() => handleScan()}
                    disabled={scanning}
                    size="lg"
                    className="w-full"
                  >
                    <Scan className="w-5 h-5 mr-2" />
                    Scan Barcode
                  </Button>

                  <Button
                    onClick={() => handleScan()}
                    disabled={scanning}
                    size="lg"
                    variant="outline"
                    className="w-full"
                  >
                    <Upload className="w-5 h-5 mr-2" />
                    Upload Label
                  </Button>

                  <Button
                    onClick={() => handleScan()}
                    disabled={scanning}
                    size="lg"
                    variant="secondary"
                    className="w-full"
                  >
                    <Shuffle className="w-5 h-5 mr-2" />
                    Random Product
                  </Button>
                </div>

                {/* Manual Barcode Entry */}
                <div className="pt-4 border-t">
                  <form onSubmit={handleBarcodeSubmit} className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="Or enter barcode manually (e.g., 3017620422003)"
                      value={barcodeInput}
                      onChange={(e) => setBarcodeInput(e.target.value)}
                      disabled={scanning}
                      className="flex-1"
                    />
                    <Button type="submit" disabled={scanning || !barcodeInput.trim()}>
                      Search
                    </Button>
                  </form>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Try: 3017620422003 (Nutella), 7613034626844 (Lindt), or 8000500310427 (Barilla)
                  </p>
                </div>
              </div>
            </Card>

            {/* Scanned Product Result */}
            {scannedProduct && (
              <div className="animate-scale-in">
                <h2 className="mb-6 text-2xl font-bold font-heading">Scan Result</h2>
                <ProductCard product={scannedProduct} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}