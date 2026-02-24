import React, { useState } from "react";
import ReviewForm from "../components/ReviewForm";
import ResultCard from "../components/ResultCard";
import { analyzeReview } from "../api/api";

export default function Home() {
	const [result, setResult] = useState(null);
	const [loading, setLoading] = useState(false);

	const handleAnalyze = async (text) => {
		setLoading(true);
		try {
			const data = await analyzeReview(text);
			setResult({ sentiment: data.sentiment, stars: data.stars });
		} catch (e) {
			console.error(e);
		} finally {
			setLoading(false);
		}
	};

	const handleReset = () => setResult(null);

	return (
		<main className="flex flex-col items-center py-12 px-4">
			<ReviewForm onAnalyze={handleAnalyze} onReset={handleReset} loading={loading} />
			<ResultCard sentiment={result?.sentiment} stars={result?.stars ?? 0} />
		</main>
	);
}
