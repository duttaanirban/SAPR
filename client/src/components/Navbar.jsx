import React from "react";

export default function Navbar() {
	return (
		<header className="w-full bg-white/80 backdrop-blur sticky top-0 z-30 shadow-sm">
			<div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="w-10 h-10 flex items-center justify-center">
						<svg viewBox="0 0 64 64" className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sentiment Analyzer logo">
							<defs>
								<linearGradient id="logoGrad" x1="0" x2="1">
									<stop offset="0%" stopColor="#6366F1" />
									<stop offset="100%" stopColor="#06B6D4" />
								</linearGradient>
							</defs>
							<circle cx="32" cy="32" r="30" fill="url(#logoGrad)" />
							<g transform="translate(0,0)">
								<circle cx="22" cy="26" r="3" fill="#fff" />
								<circle cx="42" cy="26" r="3" fill="#fff" />
								<path d="M20 38c4 4 20 4 24 0" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
							</g>
						</svg>
					</div>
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
