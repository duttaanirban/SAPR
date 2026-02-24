import React from "react";

export default function Hero() {
  const handleCTAClick = () => {
    const el = document.getElementById("review-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="w-full">
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl font-extrabold leading-tight text-gray-900">Understand customer sentiment at a glance</h2>
          <p className="mt-4 text-gray-600">
            Use our ML-powered sentiment analyzer to convert free-text reviews into actionable insights — polarity, star estimates, and key suggestions.
          </p>

          <div className="mt-6 flex gap-3">
            <button onClick={handleCTAClick} className="px-5 py-3 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700">Analyze a review</button>
            <a href="#services" className="px-5 py-3 border border-gray-200 rounded-md text-gray-700 hover:bg-gray-50">See services</a>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 shadow-lg w-full max-w-md">
            <div className="rounded-lg overflow-hidden bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-semibold">Customer Reviews</h4>
                  <p className="text-sm text-gray-500">Recent feedback summarized</p>
                </div>
                <div className="text-yellow-400 text-xl">★ ★ ★ ☆ ☆</div>
              </div>

              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">😊</div>
                  <div>
                    <div className="text-sm font-medium">Loved the product</div>
                    <div className="text-xs text-gray-500">"Really solved my problem — highly recommend."</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">😐</div>
                  <div>
                    <div className="text-sm font-medium">It's okay</div>
                    <div className="text-xs text-gray-500">"Works fine but could use improvements."</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">😞</div>
                  <div>
                    <div className="text-sm font-medium">Disappointed</div>
                    <div className="text-xs text-gray-500">"Did not meet expectations."</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="text-xs text-gray-500">Estimated sentiment: Positive</div>
                <div className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm">Analyze</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
