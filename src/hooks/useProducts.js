import { useEffect, useState } from 'react'
import axios from 'axios'
import { products as localProducts } from '../data/products'

export function useProducts() {
  const [products, setProducts] = useState(localProducts)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [apiStatus, setApiStatus] = useState('Connecting to product service…')

  useEffect(() => {
    let active = true
    async function loadProducts() {
      try {
        // This request demonstrates Axios + useEffect. The local 42-item catalogue remains authoritative.
        const response = await axios.get('https://dummyjson.com/products?limit=6', { timeout: 5000 })
        if (!active) return
        const remoteCount = Array.isArray(response.data?.products) ? response.data.products.length : 0
        setApiStatus(`API connected (${remoteCount} sample records); showing the complete local catalogue.`)
        setProducts(localProducts)
      } catch {
        if (!active) return
        setError('Product service is unavailable. Showing the complete local catalogue instead.')
        setApiStatus('Offline fallback active')
        setProducts(localProducts)
      } finally {
        if (active) setLoading(false)
      }
    }
    loadProducts()
    return () => { active = false }
  }, [])
  return { products, loading, error, apiStatus }
}
