import React, { useEffect, useState } from "react";
import ReviewForm from "./components/ReviewForm";
import ResultCard from "./components/ResultCard";
import { analyzeReview, getMetrics } from "./api/api";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [accuracy, setAccuracy] = useState(null);
  const [error, setError] = useState("");

  const handleAnalyze = async (text) => {
    setLoading(true);
    setError("");

    try {
      const data = await analyzeReview(text);
      if (!data || !data.sentiment) {
        throw new Error("Unexpected API response");
      }

      setResult({
        sentiment: data.sentiment,
        stars: data.stars,
        confidence: data.confidence,
      });
    } catch (e) {
      setResult(null);
      setError("Could not analyze this review. Check that the Flask server is running on port 5000.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError("");
  };

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const metrics = await getMetrics();
        if (mounted) {
          setAccuracy(metrics?.accuracy ?? null);
        }
      } catch {
        if (mounted) {
          setAccuracy(null);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="page-shell">
      <section className="hero-band">
        <div className="container-max hero-grid">
          <div>
            <p className="eyebrow">Sentiment Analysis for Product Reviews</p>
            <h1 className="hero-title">Turn free-text feedback into a clear sentiment score.</h1>
            <p className="hero-subtitle">
              This interface maps review text into sentiment, confidence, and a 1-5 rating using your Flask API.
            </p>
          </div>

          {/* <div className="hero-stats" aria-label="System summary">
            <div className="stat-block">
              <span className="stat-label">Backend</span>
              <span className="stat-value">Flask API</span>
            </div>
            <div className="stat-block">
              <span className="stat-label">Frontend</span>
              <span className="stat-value">React + Tailwind</span>
            </div>
            <div className="stat-block">
              <span className="stat-label">Model Accuracy</span>
              <span className="stat-value">{accuracy ? `${(accuracy * 100).toFixed(1)}%` : "Unavailable"}</span>
            </div>
          </div> */}
        </div>
      </section>

      <section className="container-max analyzer-grid">
        <div id="review-form">
          <ReviewForm onAnalyze={handleAnalyze} onReset={handleReset} loading={loading} />
        </div>

        <ResultCard
          sentiment={result?.sentiment}
          stars={result?.stars ?? 0}
          confidence={result?.confidence}
          accuracy={accuracy}
          error={error}
        />
      </section>
    </main>
  );
}

export default App;