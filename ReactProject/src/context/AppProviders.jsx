import { CartProvider } from './CartContext'
import { ThemeProvider } from './ThemeContext'
import { AuthProvider } from './AuthContext'
import { ToastProvider } from './ToastContext'

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}