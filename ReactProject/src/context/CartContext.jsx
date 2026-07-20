import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  // Load cart from localStorage when app starts
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('vinovault_cart')
    return saved ? JSON.parse(saved) : []
  })

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(
      'vinovault_cart',
      JSON.stringify(cartItems)
    )
  }, [cartItems])

  // Add item to cart
  const addToCart = (item, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id)

      if (existing) {
        return prev.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      }

      return [...prev, { ...item, quantity }]
    })
  }

  // Remove item completely
  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  // Update quantity
  const updateQuantity = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id)
      return
    }

    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: qty }
          : item
      )
    )
  }

  // Empty the cart
  const clearCart = () => setCartItems([])

  // Total item count
  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  // Cart subtotal
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    subtotal,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

// Custom hook
export function useCart() {
  return useContext(CartContext)
}