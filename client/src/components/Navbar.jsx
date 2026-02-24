import React from "react";

export default function Navbar() {
	return (
		<header className="w-full bg-white/80 backdrop-blur sticky top-0 z-30 shadow-sm">
			<div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="w-10 h-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">SA</div>
					<div>
						<div className="text-lg font-semibold">Sentiment Analyzer</div>
						<div className="text-xs text-gray-500">AI-driven product review insights</div>
					</div>
				</div>

				<nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
					<a href="#about" className="hover:text-indigo-600">About</a>
					<a href="#services" className="hover:text-indigo-600">Services</a>
					<a href="#review-form" className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">Analyze</a>
				</nav>

				<div className="md:hidden text-gray-700">☰</div>
			</div>
		</header>
	);
}
