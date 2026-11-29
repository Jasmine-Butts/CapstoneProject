const SPRING_API_URL = import.meta.VITE_SPRING_API_URL || "http://localhost:8080";

export async function getRecommendations(token, limit = 6) {
    
    if (!token) {
        throw new Error("Authentication is required");
    }

    const response = await fetch(`${SPRING_API_URL}/api/ai/recommendations?limit=${limit}`, 
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        }
    );

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error("Your session has expired.");
        }

        if (response.status === 403) {
            throw new Error("Your access has been denied.");
        }

        throw new Error(`Unable to retrieve recommendations (${response.status})`);
    }

    return response.json();

}