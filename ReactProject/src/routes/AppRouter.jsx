import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import MainLayout from '../components/Layout/MainLayout'
import AgeGateRoute from './AgeGateRoute'

import VerifyPage from '../pages/VerifyPage'
import HomePage from '../pages/HomePage'
import DrinkDetailPage from '../pages/DrinkDetailPage'
import B2BOrdersPage from '../pages/B2BOrdersPage'
import ProfilePage from '../pages/ProfilePage'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* Public Verify Route */}
        <Route path="/verify" element={
          <AgeGateRoute>
            <VerifyPage />
          </AgeGateRoute>
        } />

        {/* All App Routes */}
        <Route path="/" element={
          <AgeGateRoute>
            <MainLayout />
          </AgeGateRoute>
        }>
          
          <Route index element={<HomePage />} />
          <Route path="drink/:id" element={<DrinkDetailPage />} />
          <Route path="b2b-orders" element={<B2BOrdersPage />} />
          <Route path="profile" element={<ProfilePage />} />
        
        </Route>

      </Routes>
    </BrowserRouter>
  )
}