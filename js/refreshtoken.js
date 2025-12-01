// Function to refresh the access token using the refresh token
export async function refreshToken() {
    const refreshToken = sessionStorage.getItem("refreshToken");

    
    if (!refreshToken) {
        throw new Error("No refresh token found. Please log in again.");
    }
  
    try {
      // Make the request to the backend to get a new access token using the refresh token
      const response = await fetch(`${BASE_URL}/token/refresh/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh: refreshToken }),
      });
  
      // If the refresh request fails, throw an error
      if (!response.ok) {
        throw new Error("Failed to refresh token. Please log in again.");
      }
  
      // Parse the response to get the new access token
      const data = await response.json();
      const newAccessToken = data.access;
  
      // Store the new access token in sessionStorage
      sessionStorage.setItem("accessToken", newAccessToken);
  
      return newAccessToken; // Return the new access token
    } catch (error) {
      console.error("Error refreshing token:", error);
      throw new Error("Failed to refresh access token.");
    }
  }
  