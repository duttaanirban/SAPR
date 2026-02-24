import React from "react";

export default function Navbar() {
	return (
		<header className="w-full bg-white shadow">
			<div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
				<h1 className="text-xl font-bold">Sentiment Analyzer</h1>
				<p className="text-sm text-gray-600">Analyze product reviews quickly</p>
			</div>
		</header>
	);
}
