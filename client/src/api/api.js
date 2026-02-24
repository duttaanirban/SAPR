export async function analyzeReview(review) {
  const res = await fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ review })
  });

  return res.json();
}

export async function getMetrics() {
  try {
    const res = await fetch("http://127.0.0.1:5000/metrics");
    return res.json();
  } catch (e) {
    return { accuracy: null };
  }
}
