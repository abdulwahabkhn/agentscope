export async function apiClient<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const headers = new Headers(options?.headers);

  headers.set("Accept", "application/json");

  if (options?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(endpoint, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const statusText = response.statusText || "Unknown error";

    throw new Error(
      `API request to ${endpoint} failed: ${response.status} ${statusText}`,
    );
  }

  return (await response.json()) as T;
}
