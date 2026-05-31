import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './cartContext'

const CART_STORAGE_KEY = 'lms-cart'

const loadInitialCart = () => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadInitialCart)

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addToCart = (course) => {
    setItems((prev) => {
      if (prev.some((i) => i.id === course.id)) return prev
      return [...prev, course]
    })
  }

  const removeFromCart = (courseId) => {
    setItems((prev) => prev.filter((i) => i.id !== courseId))
  }

  const clearCart = () => setItems([])

  const total = useMemo(() => items.reduce((sum, i) => sum + (i.price || 0), 0), [items])

  const value = useMemo(
    () => ({ items, addToCart, removeFromCart, clearCart, total, count: items.length }),
    [items, total]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
