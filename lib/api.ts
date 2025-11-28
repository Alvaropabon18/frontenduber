const API_URL = 'http://localhost:3001';

let token: string | null = null;

export const setToken = (newToken: string) => {
  token = newToken;
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', newToken);
  }
};

export const getToken = () => {
  if (typeof window !== 'undefined' && !token) {
    token = localStorage.getItem('token');
  }
  return token;
};

export const clearToken = () => {
  token = null;
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
  }
};

const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const authToken = getToken();
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

export const api = {
  // Auth
  async login(email: string, password: string) {
    const result = await fetchWithAuth('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (result.token) {
      setToken(result.token);
    }
    return result;
  },

  async register(data: { name: string; email: string; password: string; phone: string }) {
    const result = await fetchWithAuth('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (result.token) {
      setToken(result.token);
    }
    return result;
  },

  // Drivers
  async getNearbyDrivers(lat: number, lng: number) {
    return fetchWithAuth('/drivers/nearby', {
      method: 'GET',
      body: JSON.stringify({ lat, lng }),
    });
  },

  // Rides
  async requestRide(data: { pickup: string; destination: string; price: number; driverId: string }) {
    return fetchWithAuth('/rides', {
      method: 'POST',
      body: JSON.stringify({
        pickupAddress: data.pickup,
        destinationAddress: data.destination,
        price: data.price,
        driver: { id: data.driverId },
      }),
    });
  },

  async calculatePrice(pickup: string, destination: string) {
    return fetchWithAuth('/rides/calculate-price', {
      method: 'POST',
      body: JSON.stringify({ pickup, destination }),
    });
  },

  async getMyRides() {
    return fetchWithAuth('/rides/my-rides');
  },

  async rateRide(rideId: string, rating: number) {
    return fetchWithAuth(`/rides/${rideId}/rate`, {
      method: 'PATCH',
      body: JSON.stringify({ rating }),
    });
  },
};