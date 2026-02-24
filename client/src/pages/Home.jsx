import React, { useState } from "react";
import ReviewForm from "../components/ReviewForm";
import ResultCard from "../components/ResultCard";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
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
		<main className="flex flex-col items-center">
			<Hero />
			<About />
			<Services />

			<section className="w-full">
				<div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-start">
					<div id="review-form">
						<ReviewForm onAnalyze={handleAnalyze} onReset={handleReset} loading={loading} />
					</div>
					<div>
						<ResultCard sentiment={result?.sentiment} stars={result?.stars ?? 0} />
					</div>
				</div>
			</section>
		</main>
	);
}
