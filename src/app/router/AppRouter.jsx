import { Route, Routes } from 'react-router-dom'
import AppLayout from '@/layouts/AppLayout.jsx'
import ShoppingLayout from '@/layouts/ShoppingLayout.jsx'
import LandingPage from '@/features/home/pages/LandingPage.jsx'
import LoginPage from '@/features/auth/pages/LoginPage.jsx'
import RegisterPage from '@/features/auth/pages/RegisterPage.jsx'
import ForgotPasswordPage from '@/features/auth/pages/ForgotPasswordPage.jsx'
import ResetPasswordPage from '@/features/auth/pages/ResetPasswordPage.jsx'
import LegalPage from '@/features/legal/pages/LegalPage.jsx'
import BooksPage from '@/features/books/pages/BooksPage.jsx'
import BookDetailPage from '@/features/books/pages/BookDetailPage.jsx'
import CheckoutPage from '@/features/checkout/pages/CheckoutPage.jsx'
import ProfilePage from '@/features/profile/pages/ProfilePage.jsx'
import OrderDetailPage from '@/features/profile/pages/OrderDetailPage.jsx'
import NotFoundPage from '@/features/not-found/pages/NotFoundPage.jsx'
import ProtectedRoute from '@/routes/ProtectedRoute.jsx'

function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password" element={<ResetPasswordPage />} />
        <Route path="legal/:document" element={<LegalPage />} />
        <Route path="books" element={<ShoppingLayout />}>
          <Route index element={<BooksPage />} />
          <Route path=":id" element={<BookDetailPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="profile/orders/:orderId" element={<OrderDetailPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
