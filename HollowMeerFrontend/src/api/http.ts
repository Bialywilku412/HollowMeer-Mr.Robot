export const baseUrl = import.meta.env.VITE_API_URL;

if (!baseUrl) {
  throw new Error(
    "VITE_API_URL is missing. Create ClientApp/.env and restart the dev server.",
  );
}

export async function errorFromResponse(response: Response): Promise<Error> {
  try {
    const problem: { title?: string; errors?: Record<string, string[]> } = 
      await response.json();
    if (problem.errors) {
      return new Error(Object.values(problem.errors).flat().join(" "));
    }
    if (problem.title) {
      return new Error(problem.title);
    }
  } catch {
    // The body was not JSON. The generic message below will do.
  }
  return new Error(`Request failed with status ${response.status}`);
}

export async function apiFetch(
  url: string,
  options: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(options.headers);
  const token = localStorage.getItem("token");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  return response;
}

export function errorMessage(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback;
}
export function authHeaders(): HeadersInit {
    const token = localStorage.getItem("token");

    return {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
}