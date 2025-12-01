// js/fetch.js
import { getAccessToken, clearTokens, saveTokens } from "./auth.js";
import { refreshAccessToken } from "./login.js";

export function fetchWithAuth(endpoint, method = "GET", body = null) {
  const token = getAccessToken();

  return fetch(endpoint, {
    method: method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: body ? JSON.stringify(body) : null
  }).then(response => {
    if (response.status === 401) {
      // Handle token expiration
      return refreshAccessToken().then(newToken => {
        return fetch(endpoint, {
          method: method,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${newToken}`
          },
          body: body ? JSON.stringify(body) : null
        });
      });
    }
    return response;
  });
}
