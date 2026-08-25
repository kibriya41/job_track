const BASE = process.env.NEXT_PUBLIC_SERVER_URL;

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    credentials: "include", // sends the Better Auth session cookie
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }

  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  list: () => request("/api/applications"),
  create: (data) => request("/api/applications", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/api/applications/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  remove: (id) => request(`/api/applications/${id}`, { method: "DELETE" }),
};
