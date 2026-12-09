const BASE = "/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
 headers: { "Content-Type": "application/json" },
    ...options,
  });
  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    const message = payload?.message || payload?.error || `Request failed (${res.status})`;
    const err = new Error(message) as Error & { field?: string };
    err.field = payload?.error;
    throw err;
  }
  return payload as T;
}

export const api = {
  services: () => request<import("../types").Service[]>("/services"),
  gallery: () => request<import("../types").GalleryItem[]>("/gallery"),
  reviews: () => request<import("../types").Review[]>("/reviews"),
  settings: () => request<import("../types").Settings>("/settings"),
  createAppointment: (body: import("../types").AppointmentPayload) =>
    request<import("../types").AppointmentResponse>("/appointments", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  createReview: (body: { author: string; text: string; rating: number; photo_url?: string }) =>
    request<import("../types").Review>("/reviews", { method: "POST", body: JSON.stringify(body) }),
  reactToReview: (body: { review_id: number; visitor_id: string; reaction: "like" | "dislike" }) =>
    request<{ ok: boolean; likes: number; dislikes: number }>("/review-reactions", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  uploadReviewPhoto: (body: { fileName: string; fileBase64: string; contentType: string }) =>
    request<{ url: string }>("/upload-review-photo", { method: "POST", body: JSON.stringify(body) }),
};
