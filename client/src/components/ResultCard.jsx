import React from "react";

function RatingBand({ stars }) {
  const slots = [1, 2, 3, 4, 5];

  return (
    <div className="rating-band" aria-label={`Predicted rating ${stars} out of 5`}>
      {slots.map((slot) => (
        <span key={slot} className={slot <= stars ? "rating-slot active" : "rating-slot"} />
      ))}
      <span className="rating-text">{stars}/5</span>
    </div>
  );
}

export default function ResultCard({ sentiment, stars, confidence, accuracy, error }) {
  return (
    <div className="panel-card result-card">
      <h2 className="panel-title">Model Output</h2>

      {!sentiment && !error && <p className="panel-copy">Run an analysis to see sentiment, confidence, and rating.</p>}

      {error && <p className="status-error">{error}</p>}

      {sentiment && (
        <>
          <div className="result-grid">
            <div className="result-item">
              <span className="result-label">Sentiment</span>
              <span className="result-value">{sentiment}</span>
            </div>

            <div className="result-item">
              <span className="result-label">Confidence</span>
              <span className="result-value">
                {typeof confidence === "number" ? `${(confidence * 100).toFixed(0)}%` : "Unavailable"}
              </span>
            </div>
          </div>

          {stars > 0 && <RatingBand stars={stars} />}
        </>
      )}

      <div className="metric-row">
        <span className="result-label">Model accuracy</span>
        <span className="result-value">{accuracy ? `${(accuracy * 100).toFixed(1)}%` : "Not available"}</span>
      </div>
    </div>
  );
}