const base = import.meta.env.VITE_API_URL || '/api';

export async function api(path, options = {}) {

  const token = sessionStorage.getItem('readscapeToken');

  const url = `${base}${path}`;

  console.log("[API REQUEST]", {
    url,
    method: options.method || "GET",
    tokenExists: Boolean(token)
  });

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? {
          Authorization: `Bearer ${token}`
        } : {}),
      ...options.headers
      
    } 
  })

  const data = response.status === 204 ? null 
    : await response.json().catch(() => null);

  console.log("[API RESPONSE]", {
    url,
    status: response.status
  });

  if (!response.ok) {
    if (response.status === 401) {
      // remove after test
      console.error("[API] Unauthorized request:", {
        url,
        status: response.status,
        response: data
      });

      console.warn("[API] Redirecting to login");

    // temp disabled for testing  
    // sessionStorage.removeItem('readscapeToken');
    // window.dispatchEvent(new Event("readscape-auth-changed"));
    // window.location.assign('/login');
    }


    throw new Error( data?.message || data?.error || 'Request failed. Please try again.');
  }
  return data;
}

export function saveLogin(data) { 
  if (!data?.token) {
    throw new Error("Authentication token missing.");
  }
  sessionStorage.setItem('readscapeToken', data.token); 
  window.dispatchEvent(new Event("readscape-auth-changed"));
}
