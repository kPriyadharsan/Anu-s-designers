const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

export const apiRequest = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(
      data?.message || `Unable to complete the request right now (${response.status}).`
    );
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return { httpStatus: response.status, data };
};

export const getHealthStatus = async () => {
  const { data } = await apiRequest('/health');
  return data;
};

export const submitEnquiry = async (payload) => {
  const { httpStatus, data } = await apiRequest('/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return { httpStatus, data };
};
