import { useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/contexts/AuthContext'
import { API_BASE_URL } from '@/utils/constants'

export function useApi() {
  const [loading, setLoading] = useState(false)
  const { token } = useAuth()

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  }

  // Fetch product data from backend API
  const fetchProduct = async (barcode) => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/products/${barcode}`, {
        headers
      })
      
      if (response.ok) {
        const product = await response.json()
        return product
      } else if (response.status === 404) {
        toast.error('Product not found in our database')
        return null
      } else {
        throw new Error('Failed to fetch product')
      }
    } catch (error) {
      console.error('Error fetching product:', error)
      toast.error('Failed to fetch product data')
      return null
    } finally {
      setLoading(false)
    }
  }

  // Create a new scan
  const createScan = async (scanData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/scans`, {
        method: 'POST',
        headers,
        body: JSON.stringify(scanData)
      })
      
      if (response.ok) {
        const result = await response.json()
        return result
      } else {
        throw new Error('Failed to create scan')
      }
    } catch (error) {
      console.error('Error creating scan:', error)
      toast.error('Failed to save scan')
      return null
    }
  }

  // Get user's scan history
  const getScanHistory = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/scans`, {
        headers
      })
      
      if (response.ok) {
        const data = await response.json()
        return data.scans || []
      } else {
        return []
      }
    } catch (error) {
      console.error('Error fetching scan history:', error)
      toast.error('Failed to fetch scan history')
      return []
    }
  }

  // Get user profile
  const getUserProfile = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/me`, {
        headers
      })
      
      if (response.ok) {
        const data = await response.json()
        return data.user
      } else {
        return null
      }
    } catch (error) {
      console.error('Error fetching user profile:', error)
      toast.error('Failed to fetch user profile')
      return null
    }
  }

  return {
    loading,
    fetchProduct,
    createScan,
    getScanHistory,
    getUserProfile
  }
}