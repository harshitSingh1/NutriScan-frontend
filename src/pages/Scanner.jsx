import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ProductCard } from '@/components/ProductCard'
import { useApi } from '@/hooks/useApi'
import { useAuth } from '@/contexts/AuthContext'
import { Scan, Upload, Shuffle, Loader2, Camera, X } from 'lucide-react'
import { toast } from 'sonner'
import { SAMPLE_BARCODES } from '@/utils/constants'

export default function Scanner() {
  const [scanning, setScanning] = useState(false)
  const [scannedProduct, setScannedProduct] = useState(null)
  const [barcodeInput, setBarcodeInput] = useState('')
  const [showCamera, setShowCamera] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const fileInputRef = useRef(null)
  const { fetchProduct, createScan, loading: apiLoading } = useApi()
  const { user } = useAuth()

  // Helper function to process product data for display
  const processProductData = (productData) => {
    if (!productData) return null

    // Helper function to get health grade from score
    const getHealthGrade = (score) => {
      if (score >= 85) return 'A'
      if (score >= 70) return 'B'
      if (score >= 50) return 'C'
      if (score >= 30) return 'D'
      return 'E'
    }

    const healthGrade = getHealthGrade(productData.Score)
    
    return {
      ...productData,
      healthGrade,
      healthScore: productData.Score,
      name: productData.product_name || 'Unknown Product',
      brand: productData.brands || 'Unknown Brand',
      ecoScore: Math.floor(Math.random() * 40) + 60, // Mock eco score for now
      tags: [
        ...(productData.categories_tags?.map(tag => tag.replace('en:', '')).slice(0, 3) || []),
        ...(productData.labels_tags?.map(tag => tag.replace('en:', '')).slice(0, 2) || [])
      ],
      allergens: productData.allergens_tags?.map(tag => tag.replace('en:', '')) || [],
      calories: productData.nutriments?.['energy-kcal_100g'] || 'N/A',
      image: productData.image_url,
      barcode: productData.code,
    }
  }

  const handleScan = async (barcode = null) => {
    if (!user) {
      toast.error('Please sign in to scan products')
      return
    }

    setScanning(true)
    setScannedProduct(null)

    try {
      let productCode = barcode
      if (!productCode) {
        // Use sample barcodes if no barcode provided
        productCode = SAMPLE_BARCODES[Math.floor(Math.random() * SAMPLE_BARCODES.length)]
      }

      const productData = await fetchProduct(productCode)
      
      if (productData) {
        const processedProduct = processProductData(productData)
        setScannedProduct(processedProduct)
        
        // Save scan to backend
        await createScan({
          barcode: productCode,
          scanType: 'barcode'
        })
        
        toast.success('Product scanned successfully!', {
          description: `Found: ${processedProduct.name}`
        })
      } else {
        toast.error('Product not found', {
          description: 'Please try a different barcode or check the product exists in our database'
        })
      }
    } catch (error) {
      console.error('Scan error:', error)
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

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      // For now, we'll simulate OCR processing with a random barcode
      // In a real implementation, you'd send the image to your backend for OCR processing
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target.result)
        // Simulate OCR processing delay
        setTimeout(() => {
          const randomBarcode = SAMPLE_BARCODES[Math.floor(Math.random() * SAMPLE_BARCODES.length)]
          handleScan(randomBarcode)
          setImagePreview(null)
        }, 2000)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCameraScan = () => {
    setShowCamera(true)
    // In a real implementation, you'd access the device camera here
    // For now, we'll simulate camera scanning with a delay
    setTimeout(() => {
      const randomBarcode = SAMPLE_BARCODES[Math.floor(Math.random() * SAMPLE_BARCODES.length)]
      handleScan(randomBarcode)
      setShowCamera(false)
    }, 3000)
  }

  const clearScan = () => {
    setScannedProduct(null)
    setImagePreview(null)
    setShowCamera(false)
  }

  const scanAnother = () => {
    clearScan()
    setBarcodeInput('')
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-4 text-center">
            <h1 className="text-4xl font-bold md:text-5xl font-heading">
              Smart Product Scanner
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
              Scan any barcode or upload a product label to get instant health and sustainability insights
            </p>
            
            {!user && (
              <div className="p-4 border rounded-lg bg-warning/10 border-warning/20">
                <p className="text-warning-foreground">
                  Please <Link to="/login" className="font-medium underline">sign in</Link> to save your scan history and access all features
                </p>
              </div>
            )}
          </div>

          {/* Scanner Interface */}
          <Card className="p-8 md:p-12">
            <div className="space-y-6">
              {/* Camera/Scanner View */}
              <div className="relative flex items-center justify-center overflow-hidden border-2 border-dashed aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl border-border">
                {showCamera ? (
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative">
                      <Camera className="w-16 h-16 text-primary animate-pulse" />
                      <div className="absolute inset-0 rounded-full scan-ripple bg-primary/20" />
                    </div>
                    <p className="text-lg font-medium">Point camera at barcode...</p>
                    <p className="text-sm text-muted-foreground">Scanning in progress</p>
                    <Button 
                      onClick={() => setShowCamera(false)} 
                      variant="outline" 
                      size="sm"
                      className="mt-2"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel Scan
                    </Button>
                  </div>
                ) : imagePreview ? (
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative w-32 h-32 mx-auto">
                      <img 
                        src={imagePreview} 
                        alt="Upload preview" 
                        className="object-cover w-full h-full rounded-lg"
                      />
                      <div className="absolute inset-0 border-2 rounded-lg border-primary animate-pulse" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 text-primary animate-spin" />
                      <p className="text-lg font-medium">Processing image...</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Extracting barcode information</p>
                  </div>
                ) : scanning ? (
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative">
                      <Loader2 className="w-16 h-16 text-primary animate-spin" />
                      <div className="absolute inset-0 rounded-full scan-ripple bg-primary/20" />
                    </div>
                    <p className="text-lg font-medium animate-pulse">Scanning product...</p>
                    <p className="text-sm text-muted-foreground">Searching our database</p>
                  </div>
                ) : (
                  <div className="space-y-4 text-center">
                    <div className="p-6 mx-auto rounded-full bg-primary/10 w-fit">
                      <Scan className="w-12 h-12 mx-auto text-primary" />
                    </div>
                    <div>
                      <p className="text-lg font-medium">Ready to scan</p>
                      <p className="text-muted-foreground">Choose a scanning method below</p>
                    </div>
                  </div>
                )}

                {/* Scanning overlay animation */}
                {scanning && (
                  <div className="absolute inset-0 border-4 border-primary rounded-xl animate-pulse" />
                )}
              </div>

              {/* Action Buttons */}
              <div className="grid gap-4 md:grid-cols-3">
                <Button
                  onClick={handleCameraScan}
                  disabled={scanning || !user || showCamera}
                  size="lg"
                  className="w-full"
                >
                  <Camera className="w-5 h-5 mr-2" />
                  Camera Scan
                </Button>

                <Button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={scanning || !user}
                  size="lg"
                  variant="outline"
                  className="w-full"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Upload Image
                </Button>

                <Button
                  onClick={() => handleScan()}
                  disabled={scanning || !user}
                  size="lg"
                  variant="secondary"
                  className="w-full"
                >
                  <Shuffle className="w-5 h-5 mr-2" />
                  Random Product
                </Button>

                {/* Hidden file input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </div>

              {/* Manual Barcode Entry */}
              <div className="pt-6 border-t">
                <form onSubmit={handleBarcodeSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="barcode" className="block mb-2 text-sm font-medium">
                      Or enter barcode manually
                    </label>
                    <div className="flex gap-2">
                      <Input
                        id="barcode"
                        type="text"
                        placeholder="Enter barcode (e.g., 3017620422003)"
                        value={barcodeInput}
                        onChange={(e) => setBarcodeInput(e.target.value)}
                        disabled={scanning || !user}
                        className="flex-1"
                      />
                      <Button 
                        type="submit" 
                        disabled={scanning || !barcodeInput.trim() || !user}
                      >
                        Search
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>Try sample barcodes:</span>
                    {SAMPLE_BARCODES.slice(0, 4).map((barcode) => (
                      <button
                        key={barcode}
                        type="button"
                        onClick={() => setBarcodeInput(barcode)}
                        className="px-2 py-1 border rounded hover:bg-muted/50 border-border"
                        disabled={scanning || !user}
                      >
                        {barcode}
                      </button>
                    ))}
                  </div>
                </form>
              </div>

              {/* Scan Tips */}
              <div className="p-4 border rounded-lg bg-muted/30 border-border">
                <h3 className="mb-2 font-medium">Scanning Tips</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Ensure good lighting when using camera scan</li>
                  <li>• Keep the barcode steady and centered in frame</li>
                  <li>• For best results, upload clear product label images</li>
                  <li>• Use manual entry if barcode is damaged or unclear</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Scanned Product Result */}
          {scannedProduct && (
            <div className="animate-scale-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold font-heading">Scan Result</h2>
                <div className="flex gap-2">
                  <Button onClick={scanAnother} variant="outline" size="sm">
                    Scan Another
                  </Button>
                  <Button asChild size="sm">
                    <Link to={`/product/${scannedProduct.code || scannedProduct.barcode}`}>
                      View Details
                    </Link>
                  </Button>
                </div>
              </div>
              
              <ProductCard product={scannedProduct} />
              
              {/* Quick Actions */}
              <div className="grid gap-4 mt-6 md:grid-cols-2">
                <Card className="p-4">
                  <h3 className="mb-2 font-semibold">What's Next?</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• View detailed nutrition analysis</li>
                    <li>• Check for healthier alternatives</li>
                    <li>• Save to your favorites</li>
                    <li>• Share with friends</li>
                  </ul>
                </Card>
                <Card className="p-4">
                  <h3 className="mb-2 font-semibold">Scan Statistics</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Scan saved to history</span>
                      <span className="font-medium text-success">✓</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Database match</span>
                      <span className="font-medium text-success">Found</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Data completeness</span>
                      <span className="font-medium">
                        {scannedProduct.product_name ? 'High' : 'Medium'}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Recent Scans Prompt */}
          {user && !scannedProduct && (
            <Card className="p-6 text-center">
              <h3 className="mb-2 text-lg font-semibold">View Your Scan History</h3>
              <p className="mb-4 text-muted-foreground">
                Check out your previously scanned products and track your progress
              </p>
              <Button asChild variant="outline">
                <Link to="/dashboard">View Dashboard</Link>
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}