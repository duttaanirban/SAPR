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
		<div className="w-full bg-white p-6 rounded-2xl shadow-md border">
			<label className="block text-sm font-medium text-gray-700 mb-2">Product Review</label>
			<textarea
				value={text}
				onChange={(e) => setText(e.target.value)}
				placeholder="Write a review..."
				className="w-full border border-gray-200 rounded-md p-3 h-40 resize-y focus:outline-none focus:ring-2 focus:ring-indigo-200"
			/>
			<div className="flex gap-3 mt-4">
				<button
					onClick={handleAnalyze}
					disabled={loading}
					className="bg-indigo-600 text-white px-4 py-2 rounded-md disabled:opacity-60 shadow"
				>
					{loading ? "Analyzing..." : "Analyze"}
				</button>

				<button onClick={handleClear} className="bg-gray-100 text-gray-800 px-4 py-2 rounded-md border">
					Clear
				</button>
			</div>
		</div>
	);
}
