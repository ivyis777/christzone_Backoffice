import { refreshToken } from './refreshtoken.js';

const MAX_RETRIES = 2; // Maximum number of retries for token refresh

export async function apiRequest(url, method = "GET", payload = null, accessToken = sessionStorage.getItem("accessToken"), retryCount = 0) {
    try {
        const options = {
            method,
            headers: {
                "Authorization": `Bearer ${accessToken}`,
            },
        };
        console.log(method, accessToken)

        // Handle payload (JSON or FormData)
        if (payload) {
            if (payload instanceof FormData) {
                console.log("in formdata")
                for (const [key, value] of payload.entries()) {
                    console.log(`${key}: ${value}`);
                }
                options.body = payload; // Let the browser set Content-Type for FormData
            } else {
                console.log("in payload")

                options.headers["Content-Type"] = "application/json";
                options.body = JSON.stringify(payload);
            }
        }
        console.log(options)

        const response = await fetch(url, options);


        // Handle token expiration (401 Unauthorized)
        if (response.status === 401 && retryCount < MAX_RETRIES) {
            console.warn("Access token expired. Refreshing...");
            const newAccessToken = await refreshToken();
            if (!newAccessToken) {
                console.error("Token refresh failed. Redirecting to login...");
                sessionStorage.clear();
                window.location.href = "/login.html";
                return null;
            }
            sessionStorage.setItem("accessToken", newAccessToken);
            return apiRequest(url, method, payload, newAccessToken, retryCount + 1);
        }


        // Handle successful response
        if (response.ok) {
            if (response.headers.get("Content-Type")?.includes("application/json")) {
                return await response.json();
            } else {
                return await response.text(); // Handle non-JSON responses
            }
        } else {
            // Handle error responses
            const errorData = await response.json();
            console.error("Error Response:", errorData);
            return { error: true, status: response.status, message: errorData.message };
        }
    } catch (error) {
        console.error("Error:", error);
        return { error: true, message: "An unexpected error occurred. Please try again." };
    }
}






