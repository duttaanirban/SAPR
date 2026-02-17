import { useState } from "react";
import { analyzeReview } from "./api/api.js";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [stars, setStars] = useState(0);


  // analyze review
  const handleAnalyze = async () => {
  const data = await analyzeReview(text);
  console.log(data);
  setResult(data.sentiment);
  setStars(data.stars);
};

  // reset button
  const handleReset = () => {
    setText("");
    setResult("");
    setStars(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-10 bg-gray-50">

      <h1 className="text-2xl font-bold mb-6">
        Sentiment Analyzer
      </h1>

      {/* textarea */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your product review..."
        className="border p-4 w-96 rounded shadow"
      />

      {/* buttons */}
      <div className="flex gap-4 mt-4">
        <button
          onClick={handleAnalyze}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Analyze
        </button>

        <button
          onClick={handleReset}
          className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Reset
        </button>
      </div>

      {/* result */}
      {result && (
        <h2 className="mt-6 text-xl font-semibold">
          Result: {result}
        </h2>
      )}

      {stars > 0 && (
  <div className="mt-4 text-2xl text-yellow-500">
    {"★".repeat(stars)}
    {"☆".repeat(5 - stars)}
  </div>
)}

    </div>
  );
}

export default App;
