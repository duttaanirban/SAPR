import React from "react";

function ServiceCard({ title, desc, children }) {
  return (
    <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
      <div className="w-12 h-12 flex items-center justify-center bg-indigo-50 rounded-md mb-4">{children}</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="w-full">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold">Our Services</h3>
        <p className="mt-2 text-gray-600">Features that help you turn reviews into product improvements.</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <ServiceCard title="Polarity Detection" desc="Classify reviews as positive, neutral or negative.">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2v20" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round"/></svg>
          </ServiceCard>

          <ServiceCard title="Star Estimation" desc="Estimate 1-5 star scores from text reviews.">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 17l-5 3 1-6-4-4 6-1 3-5 3 5 6 1-4 4 1 6z" stroke="#06B6D4" strokeWidth="0.5" fill="#06B6D4"/></svg>
          </ServiceCard>

          <ServiceCard title="Summary + Insights" desc="Short summary and suggestions for product teams.">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="12" rx="2" stroke="#4F46E5" strokeWidth="1.2"/></svg>
          </ServiceCard>
        </div>
      </div>
    </section>
  );
}
