// src/hooks/useApi.js (enhanced)
import { useState, useEffect } from 'react'
import { toast } from 'sonner'

const BASE_URL = 'http://localhost:5000'

export function useApi() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // Check if user is authenticated
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token')
        if (token) {
          // Verify token with backend
          const response = await fetch(`${BASE_URL}/api/auth/me`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
          if (response.ok) {
            const userData = await response.json()
            setUser(userData)
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      }
    }
    checkAuth()
  }, [])

  // Fetch product data from Open Food Facts
  const fetchProductData = async (barcode) => {
    try {
      setLoading(true)
      const response = await fetch(`https://world.openfoodfacts.org/api/v2/product/${barcode}.json`)
      const data = await response.json()
      
      if (data.status === 1) {
        return data.product
      } else {
        toast.error('Product not found')
        return null
      }
    } catch (error) {
      toast.error('Failed to fetch product data')
      return null
    } finally {
      setLoading(false)
    }
  }

  // Save product to backend
  const saveProduct = async (productData) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${BASE_URL}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        body: JSON.stringify(productData),
      })
      return await response.json()
    } catch (error) {
      console.error('Failed to save product:', error)
      return null
    }
  }

  // Get user's scan history
  const getScanHistory = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${BASE_URL}/api/scans`, {
        headers: {
          ...(token && { 'Authorization': `Bearer ${token}` })
        }
      })
      if (response.ok) {
        return await response.json()
      }
      return []
    } catch (error) {
      console.error('Failed to fetch scan history:', error)
      return []
    }
  }

  // Add product to favorites
  const addToFavorites = async (productId) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${BASE_URL}/api/favorites`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        body: JSON.stringify({ productId }),
      })
      return await response.json()
    } catch (error) {
      console.error('Failed to add to favorites:', error)
      return null
    }
  }

  // User login
  const login = async (email, password) => {
    try {
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })
      const data = await response.json()
      
      if (response.ok) {
        localStorage.setItem('token', data.token)
        setUser(data.user)
        toast.success('Login successful!')
        return data
      } else {
        toast.error(data.message || 'Login failed')
        return null
      }
    } catch (error) {
      toast.error('Login failed')
      return null
    }
  }

  // User registration
  const register = async (userData) => {
    try {
      const response = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      })
      const data = await response.json()
      
      if (response.ok) {
        localStorage.setItem('token', data.token)
        setUser(data.user)
        toast.success('Registration successful!')
        return data
      } else {
        toast.error(data.message || 'Registration failed')
        return null
      }
    } catch (error) {
      toast.error('Registration failed')
      return null
    }
  }

  // User logout
  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    toast.success('Logged out successfully')
  }

  return {
    user,
    loading,
    fetchProductData,
    saveProduct,
    getScanHistory,
    addToFavorites,
    login,
    register,
    logout,
  }
}