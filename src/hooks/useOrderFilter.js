import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { getOrdersForDashboard } from "../store/actions";
import { isAdminConsole } from "../utils";

export const ORDERS_PAGE_SIZE = 10;

/**
 * Server-side orders pagination for the admin and seller consoles.
 * The page number in the URL is 1-based (friendly), the API expects 0-based.
 */
const useOrderFilter = ({ pageSize = ORDERS_PAGE_SIZE, enabled = true } = {}) => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const isAdmin = isAdminConsole(user);

  const page = Math.max(
    0,
    (searchParams.get("page") ? Number(searchParams.get("page")) : 1) - 1,
  );

  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const params = new URLSearchParams();
    params.set("pageNumber", String(page));
    params.set("pageSize", String(pageSize));
    params.set("sortBy", "orderId");
    params.set("sortOrder", "desc");

    dispatch(getOrdersForDashboard(params.toString(), isAdmin));
  }, [dispatch, isAdmin, page, pageSize, refreshKey, enabled]);

  const reload = useCallback(() => setRefreshKey((key) => key + 1), []);

  return { page, pageSize, reload };
};

export default useOrderFilter;
