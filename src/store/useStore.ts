// src/store/useStore.ts
// yarn add zustand  ýa-da  npm install zustand

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ==================== TYPES ====================
interface User {
  id: number
  name: string
  email: string
  phone: string
  token: string
}

export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
}

interface StoreState {
  // ---- USER ----
  user: User | null
  isLoggedIn: boolean
  login: (user: User) => void
  logout: () => void

  // ---- CART ----
  cartItems: CartItem[]
  addToCart: (item: Omit<CartItem, 'quantity'>) => void
  removeFromCart: (id: number) => void
  increaseQty: (id: number) => void
  decreaseQty: (id: number) => void
  clearCart: () => void
  cartCount: () => number
  cartTotal: () => number
}

// ==================== STORE ====================
export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // ---------- USER ----------
      user: null,
      isLoggedIn: false,

      login: (user) => set({ user, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false, cartItems: [] }),

      // ---------- CART ----------
      cartItems: [],

      addToCart: (item) => {
        const existing = get().cartItems.find((i) => i.id === item.id)
        if (existing) {
          set({
            cartItems: get().cartItems.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          })
        } else {
          set({ cartItems: [...get().cartItems, { ...item, quantity: 1 }] })
        }
      },

      removeFromCart: (id) =>
        set({ cartItems: get().cartItems.filter((i) => i.id !== id) }),

      increaseQty: (id) =>
        set({
          cartItems: get().cartItems.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }),

      decreaseQty: (id) =>
        set({
          cartItems: get().cartItems
            .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
            .filter((i) => i.quantity > 0),
        }),

      clearCart: () => set({ cartItems: [] }),

      cartCount: () => get().cartItems.reduce((sum, i) => sum + i.quantity, 0),

      cartTotal: () =>
        get().cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    {
      name: 'shop-storage', // localStorage-da saklanar
      partialize: (state) => ({
        user: state.user,
        isLoggedIn: state.isLoggedIn,
        cartItems: state.cartItems,
      }),
    }
  )
)
