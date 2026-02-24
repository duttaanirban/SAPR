import React from "react";

export default function About() {
  return (
    <section id="about" className="w-full bg-white/50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-2xl font-semibold">About Sentiment Analysis</h3>
        <p className="mt-4 text-gray-600 max-w-3xl">
          Sentiment analysis (or opinion mining) is the use of natural language processing, text analysis, and computational linguistics to identify and extract subjective information in source materials.
          Our service leverages a transformer-based model trained on product reviews to provide accurate polarity predictions and estimated star ratings.
        </p>
      </div>
    </section>
  );
}
