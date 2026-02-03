import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  isDark: true,
  toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
}))

export const useCartStore = create((set) => ({
  items: [],
  addItem: (product) => set((state) => {
    const existing = state.items.find(item => item.id === product.id)
    if (existing) {
      return {
        items: state.items.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
    }
    return { items: [...state.items, { ...product, quantity: 1 }] }
  }),
  removeItem: (productId) => set((state) => ({
    items: state.items.filter(item => item.id !== productId)
  })),
  updateQuantity: (productId, quantity) => set((state) => ({
    items: state.items.map(item =>
      item.id === productId ? { ...item, quantity } : item
    ).filter(item => item.quantity > 0)
  })),
  clearCart: () => set({ items: [] }),
  getTotal: () => {
    const state = useCartStore.getState()
    return state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  }
}))

export const useAuthStore = create((set) => ({
  user: null,
  isAdmin: false,
  login: (user) => set({ user, isAdmin: user.role === 'admin' }),
  logout: () => set({ user: null, isAdmin: false }),
}))

export const useNotificationStore = create((set) => ({
  notifications: [],
  addNotification: (message, type = 'success', duration = 3000) => set((state) => {
    const id = Date.now()
    const notification = { id, message, type }
    
    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id)
      }))
    }, duration)
    
    return {
      notifications: [...state.notifications, notification]
    }
  }),
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),
}))
