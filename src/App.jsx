import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import OrderLookup from './pages/OrderLookup'
import Quiz from './pages/Quiz'
import DemoLab from './pages/DemoLab'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product" element={<Product />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="confirmation" element={<Confirmation />} />
        <Route path="confirmation/:orderNumber" element={<Confirmation />} />
        <Route path="order-lookup" element={<OrderLookup />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="demo-lab" element={<DemoLab />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
