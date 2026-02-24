import React, { useState } from "react";

export default function ReviewForm({ onAnalyze, onReset, loading }) {
  const [text, setText] = useState("");

  const handleAnalyze = () => {
    if (!text.trim()) return;
    onAnalyze(text.trim());
  };

  const handleClear = () => {
    setText("");
    onReset?.();
  };

  return (
    <div className="panel-card">
      <h2 className="panel-title">Review Input</h2>
      <p className="panel-copy">Paste a customer comment and run sentiment classification.</p>

      <label className="field-label" htmlFor="review-input">
        Product Review
      </label>

      <textarea
        id="review-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Example: The build quality is great, but battery life drops quickly after updates."
        className="review-input"
      />

      <div className="form-meta">
        <span>{text.length} chars</span>
        <span>Minimum 1 character</span>
      </div>

      <div className="btn-row">
        <button onClick={handleAnalyze} disabled={loading || !text.trim()} className="btn-primary">
          {loading ? "Analyzing..." : "Analyze Review"}
        </button>
        <button onClick={handleClear} className="btn-secondary">
          Clear
        </button>
      </div>
    </div>
  );
}