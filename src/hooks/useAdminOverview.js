import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../api/api";

const messageFrom = (error) =>
  error?.response?.data?.message ||
  error?.response?.data?.description ||
  error?.message ||
  "Backend se data nahi mila";

/**
 * Loads the real admin datasets used by the dashboard and reports screens.
 * All values come from existing endpoints — nothing is mocked.
 */
export default function useAdminOverview({
  includeOrders = true,
  includeProducts = true,
} = {}) {
  const [state, setState] = useState({
    loading: true,
    error: null,
    analytics: null,
    orders: [],
    products: [],
  });
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let alive = true;

    const load = async () => {
      setState((previous) => ({ ...previous, loading: true, error: null }));

      try {
        const requests = [api.get("/admin/app/analytics")];
        if (includeOrders) {
          requests.push(
            api.get(
              "/admin/orders?pageNumber=0&pageSize=100&sortBy=orderId&sortOrder=desc",
            ),
          );
        }
        if (includeProducts) {
          requests.push(
            api.get(
              "/admin/products?pageNumber=0&pageSize=200&sortBy=productId&sortOrder=asc",
            ),
          );
        }

        const responses = await Promise.all(requests);
        if (!alive) return;

        setState({
          loading: false,
          error: null,
          analytics: responses[0]?.data || null,
          orders: includeOrders ? responses[1]?.data?.content || [] : [],
          products: includeProducts
            ? responses[includeOrders ? 2 : 1]?.data?.content || []
            : [],
        });
      } catch (error) {
        if (!alive) return;
        setState({
          loading: false,
          error: messageFrom(error),
          analytics: null,
          orders: [],
          products: [],
        });
      }
    };

    load();

    return () => {
      alive = false;
    };
  }, [includeOrders, includeProducts, refreshKey]);

  const reload = useCallback(() => setRefreshKey((key) => key + 1), []);

  return useMemo(() => ({ ...state, reload }), [state, reload]);
}
