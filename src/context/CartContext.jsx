import { createContext, useEffect, useMemo, useState } from 'react'
import { products as catalogue } from '../data/products'

export const CartContext = createContext(null)
const read = (key) => { try { return JSON.parse(localStorage.getItem(key)) || [] } catch { return [] } }

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => read('smartcart:cart'))
  const [wishlist, setWishlist] = useState(() => read('smartcart:wishlist'))
  useEffect(() => { localStorage.setItem('smartcart:cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('smartcart:wishlist', JSON.stringify(wishlist)) }, [wishlist])

  const addToCart = (product) => setCart(current => {
    const found = current.find(item => item.id === product.id)
    return found ? current.map(item => item.id === product.id ? {...item, quantity:item.quantity+1} : item) : [...current, {...product, quantity:1}]
  })
  const removeFromCart = id => setCart(current => current.filter(item => item.id !== id))
  const changeQuantity = (id, amount) => setCart(current => current.map(item => item.id === id ? {...item, quantity:Math.max(1,item.quantity+amount)} : item))
  const toggleWishlist = product => setWishlist(current => current.some(item => item.id === product.id) ? current.filter(item => item.id !== product.id) : [...current, product])
  const isWishlisted = id => wishlist.some(item => item.id === id)
  const cartCount = cart.reduce((sum,item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum,item) => sum + item.price * item.quantity, 0)
  const value = useMemo(() => ({cart,wishlist,cartCount,subtotal,addToCart,removeFromCart,changeQuantity,toggleWishlist,isWishlisted,setCart}), [cart,wishlist,cartCount,subtotal])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
