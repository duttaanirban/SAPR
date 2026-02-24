import React, { useState } from "react";

export default function ReviewForm({ onAnalyze, onReset, loading }) {
	const [text, setText] = useState("");

	const handleAnalyze = () => {
		if (!text) return;
		onAnalyze(text);
	};

	const handleClear = () => {
		setText("");
		onReset && onReset();
	};

	return (
		<div className="w-full max-w-2xl bg-white p-6 rounded shadow">
			<label className="block text-sm font-medium text-gray-700 mb-2">Product Review</label>
			<textarea
				value={text}
				onChange={(e) => setText(e.target.value)}
				placeholder="Write a review..."
				className="w-full border rounded p-3 h-32 resize-y"
			/>
			<div className="flex gap-3 mt-4">
				<button
					onClick={handleAnalyze}
					disabled={loading}
					className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
				>
					{loading ? "Analyzing..." : "Analyze"}
				</button>

				<button onClick={handleClear} className="bg-gray-300 text-gray-800 px-4 py-2 rounded">
					Clear
				</button>
			</div>
		</div>
	);
}
