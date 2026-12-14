import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

const has = (user, role) => Boolean(user?.roles?.includes(role))

const PrivateRoute = ({
  publicPage = false,
  adminOnly = false,
  sellerOnly = false,
  superAdminOnly = false,
}) => {
  const { user } = useSelector((state) => state.auth);
  const isSuperAdmin = has(user, "ROLE_SUPER_ADMIN");
  const isAdmin = has(user, "ROLE_ADMIN") || isSuperAdmin;
  // A plain ADMIN is not an operating seller. Only a real SELLER account or
  // the Super Admin (who owns every mode) may open the seller console.
  const isSeller = has(user, "ROLE_SELLER") || isSuperAdmin;
  const location = useLocation();

  // Public pages (login, register) -> if logged in, redirect to the right home
  if (publicPage) {
    return user ? <Navigate to={isAdmin ? "/admin" : isSeller ? "/seller" : "/"} /> : <Outlet />;
  }

  // Accounts, finance and audit trail belong to the platform owner only.
  if (superAdminOnly && !isSuperAdmin) {
    return <Navigate to="/admin" replace />;
  }

  // Admin console -> admins and the platform owner.
  if (adminOnly && !isAdmin) {
    return <Navigate to={isSeller ? "/seller" : "/"} replace />;
  }

  // Seller panel: sellers, admins and the platform owner.
  if (sellerOnly) {
    if (!isSeller) {
      return <Navigate to="/" replace />;
    }
    return <Outlet />;
  }

  // Normal private pages (like checkout) -> any authenticated user can access
  return user ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace />;
}

export default PrivateRoute
