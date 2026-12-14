import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import './App.css'
import { toast } from 'react-hot-toast'
import { AUTH_EXPIRED_EVENT } from './api/api'
import Products from './components/products/Products'
import ProductDetail from './components/products/ProductDetail'
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Home from './components/home/Home'
import Navbar from './components/shared/Navbar'
import About from './components/About'
import Contact from './components/Contact'
import { Toaster } from 'react-hot-toast'
import Cart from './components/cart/Cart'
import LogIn from './components/auth/LogIn'
import PrivateRoute from './components/PrivateRoute'
import Register from './components/auth/Register'
import Checkout from './components/checkout/Checkout'
import PaymentConfirmation from './components/checkout/PaymentConfirmation'
import MockGateway from './components/checkout/MockGateway'
import AdminLayout from './components/admin/AdminLayout'
import DashBoard from './components/admin/dashboard/DashBoard'
import Reports from './components/admin/reports/Reports'
import Settings from './components/admin/settings/Settings'
import Sellers from './components/admin/sellers/Sellers'
import Users from './components/admin/users/Users'
import AuditLogs from './components/admin/audit/AuditLogs'
import Payments from './components/admin/payments/Payments'
import Reviews from './components/admin/reviews/Reviews'
import AdminProducts from './components/admin/products/AdminProducts'
import Category from './components/admin/categories/Category'
import Orders from './components/admin/orders/Orders'
import TrackOrder from './components/orders/TrackOrder'
import Wishlist from './components/wishlist/Wishlist'
import Footer from './components/shared/Footer'
import BackToTop from './components/shared/BackToTop'
import SellerDashboard from './components/seller/dashboard/SellerDashboard'

const CONSOLE_ROUTES = ["/admin", "/seller"];

/** Console routes own the whole screen; the storefront chrome is hidden there. */
const isConsoleRoute = (pathname) =>
  CONSOLE_ROUTES.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

/**
 * A saved JWT can expire (or become invalid after a server redeploy/secret
 * rotation). Without this handler the console keeps firing protected requests
 * with the dead token, so every page load produced a burst of 401s while the
 * UI stayed stuck. Here we clear the session once and send the user to login.
 */
function SessionExpiryHandler() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const handleExpired = () => {
      dispatch({ type: "LOG_OUT" });

      if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
        return;
      }

      toast.error("Session expire ho gayi. Dobara login karein.");
      navigate("/login", { replace: true });
    };

    window.addEventListener(AUTH_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, handleExpired);
  }, [dispatch, navigate, pathname]);

  return null;
}

// Wrapper to conditionally show the storefront footer
function Layout({ children }) {
  const { pathname } = useLocation();
  const hideFooterRoutes = ["/checkout", "/order-confirm", "/mock-gateway"];
  const shouldHideFooter =
    isConsoleRoute(pathname) ||
    hideFooterRoutes.some((path) => pathname.startsWith(path));

  return (
    <div className="flex flex-col min-h-screen">
      {/* main content grows */}
      <main className="flex-1">{children}</main>

      {/* footer only if allowed */}
      {!shouldHideFooter && <Footer />}
    </div>
  );
}

function Shell() {
  const { pathname } = useLocation();

  return (
    <>
      {!isConsoleRoute(pathname) && <Navbar />}
      {!isConsoleRoute(pathname) && <BackToTop />}
      <Layout>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
          <Route path='/products/:productId' element={<ProductDetail />} />
          <Route path='/wishlist' element={<Wishlist />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/track-order' element={<TrackOrder />} />
          <Route path='/cart' element={<Cart />} />

          <Route path='/' element={<PrivateRoute />}>
            <Route path='/checkout' element={<Checkout />} />
            <Route path='/order-confirm' element={<PaymentConfirmation />} />
            <Route path='/mock-gateway' element={<MockGateway />} />
          </Route>

          <Route path='/' element={<PrivateRoute publicPage />}>
            <Route path='/login' element={<LogIn />} />
            <Route path='/register' element={<Register />} />
          </Route>

          <Route path='/' element={<PrivateRoute adminOnly />}>
            <Route path='/admin' element={<AdminLayout />}>
              <Route path='' element={<DashBoard />} />
              <Route path='reports' element={<Reports />} />
              <Route path='settings' element={<Settings />} />
              <Route path='products' element={<AdminProducts />} />
              <Route path='sellers' element={<Sellers />} />
              <Route path='orders' element={<Orders />} />
              <Route path='reviews' element={<Reviews />} />
              <Route path='categories' element={<Category />} />
              <Route element={<PrivateRoute superAdminOnly />}>
                <Route path='users' element={<Users />} />
                <Route path='payments' element={<Payments />} />
                <Route path='audit-logs' element={<AuditLogs />} />
              </Route>
            </Route>
          </Route>

          <Route path='/' element={<PrivateRoute sellerOnly />}>
            <Route path='/seller' element={<AdminLayout />}>
              <Route path='' element={<SellerDashboard />} />
              <Route path='products' element={<AdminProducts />} />
              <Route path='orders' element={<Orders />} />
            </Route>
          </Route>
        </Routes>
      </Layout>
      <Toaster position='bottom-center' />
    </>
  )
}

function App() {
  return (
    <Router>
      <SessionExpiryHandler />
      <Shell />
    </Router>
  )
}

export default App
