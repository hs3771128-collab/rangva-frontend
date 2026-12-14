import axios from "axios";

/**
 * Fired when a request that carried a JWT came back 401, meaning the saved
 * session is dead (expired token, rotated JWT secret after a redeploy, ...).
 * The app listens for it, clears the redux user and sends the visitor to the
 * login screen instead of retrying the same dead token on every page.
 */
export const AUTH_EXPIRED_EVENT = "rangva:auth-expired";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_BACK_END_URL ?? "http://localhost:8080"}/api`,
    withCredentials: true,
})

/**
 * The backend also accepts the JWT in an Authorization header. Sending it
 * keeps authentication working when the storefront and API are on different
 * domains (for example Netlify + Render) and the browser blocks the
 * third-party login cookie.
 */
api.interceptors.request.use((config) => {
    try {
        const auth = JSON.parse(localStorage.getItem("auth") || "null");
        let token = auth?.jwtToken;
        if (typeof token === "string" && token.includes("=")) {
            // Older sessions stored the whole cookie ("name=token").
            token = token.slice(token.indexOf("=") + 1);
        }
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    } catch {
        // A broken localStorage entry should never block the request.
    }
    return config;
});

let lastExpiryEventAt = 0;

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error?.response?.status;
        const config = error?.config || {};
        const url = config.url || "";
        const headers = config.headers;
        const sentToken = Boolean(
            typeof headers?.get === "function"
                ? headers.get("Authorization")
                : headers?.Authorization,
        );
        const isLoginRequest = /\/auth\/(signin|signup)/.test(url);

        // Only react when a token was actually sent: an anonymous 401 is a
        // normal "please log in" answer, not a dead session.
        if (status === 401 && sentToken && !isLoginRequest) {
            try {
                localStorage.removeItem("auth");
            } catch {
                // Storage can be unavailable in private mode; ignore.
            }

            // Several dashboard requests can fail together; notify once.
            const now = Date.now();
            if (now - lastExpiryEventAt > 2000) {
                lastExpiryEventAt = now;
                window.dispatchEvent(
                    new CustomEvent(AUTH_EXPIRED_EVENT, { detail: { url } }),
                );
            }
        }

        return Promise.reject(error);
    },
);

export default api
