import React from "react";

/**
 * GridHoverHero Component
 * Renders an interactive, responsive grid of cards featuring a soft neumorphic shadow transition
 * and lift animation upon hover. Fully customizable for technical metrics or feature boxes.
 */
export default function GridHoverHero({
  items = [
    { title: "Fast", desc: "Lightning speed performance" },
    { title: "Secure", desc: "Top-notch security features" },
    { title: "Scalable", desc: "Grow without limits" },
    { title: "Modern", desc: "Beautiful UI/UX design" },
  ],
  className = "",
}) {
  return (
    <section className={`py-12 flex items-center justify-center ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl w-full p-4">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="p-8 rounded-xl bg-white shadow-[inset_4px_4px_8px_#d1d5db,inset_-4px_-4px_8px_#ffffff]
                       hover:shadow-[4px_4px_8px_#d1d5db,-4px_-4px_8px_#ffffff]
                       transition-all duration-300 transform hover:-translate-y-2 cursor-pointer
                       border border-gray-100"
          >
            <h3 className="text-xl font-bold font-headline mb-2 text-gray-800">{item.title}</h3>
            <p className="text-gray-600 font-body text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
