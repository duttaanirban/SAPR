const RAW_API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:5000";
const API_BASE = RAW_API_BASE.startsWith("http")
  ? RAW_API_BASE
  : `https://${RAW_API_BASE}`;

export async function analyzeReview(review) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ review })
  });

  return res.json();
}

export async function getMetrics() {
  try {
    const res = await fetch(`${API_BASE}/metrics`);
    return res.json();
  } catch {
    return { accuracy: null };
  }
}
