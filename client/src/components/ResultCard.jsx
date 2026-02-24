import React from "react";

export default function ResultCard({ sentiment, stars }) {
	if (!sentiment) return null;

	return (
		<div className="w-full max-w-2xl bg-white p-6 rounded shadow mt-4">
			<h2 className="text-lg font-semibold">Analysis</h2>
			<p className="mt-2">Sentiment: <span className="font-medium">{sentiment}</span></p>
			{stars > 0 && (
				<div className="mt-2 text-yellow-500 text-2xl">
					{"★".repeat(stars)}{"☆".repeat(5 - stars)}
				</div>
			)}
		</div>
	);
}
