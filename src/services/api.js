const API_URL = import.meta.env.VITE_API_URL;

// Sends a request to our API and gives back the data.
// If something goes wrong, it throws an error with a message we can show.
export async function sendRequest(path, method, body) {
  let response;
  let data;

  try {
    response = await fetch(API_URL + path, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    data = await response.json();
  } catch {
    throw new Error("Can't reach the server. Please try again.");
  }

  // fetch does not fail by itself for a 400 or 404, so we check here
  if (!response.ok) {
    throw new Error(data.error);
  }

  return data;
}
