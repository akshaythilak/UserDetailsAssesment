const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function apiClient<T>(
  endpoint: string,
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "API Error");
  }

  return response.json() as Promise<T>;
}