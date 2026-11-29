const MAL_BASE_URL = "https://api.myanimelist.net/v2";
const MAL_CLIENT_ID = process.env.MAL_CLIENT_ID || "";

export async function malClient<T>(endpoint: string): Promise<T> {
  const url = `${MAL_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    headers: {
      "X-MAL-CLIENT-ID": MAL_CLIENT_ID,
    },
  });

  if (!response.ok) {
    throw new Error(`MAL API request failed with status ${response.status}`);
  }

  return response.json() as T;
}
