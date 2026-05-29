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
  renderItem,
  className = "",
  gridClassName = "",
}) {
  return (
    <section className={`flex items-center justify-center ${className}`}>
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 w-full ${gridClassName}`}>
        {items.map((item, idx) => (
          <div
            key={item.id || item.title || idx}
            className="group min-h-full border-2 border-ink bg-paper shadow-paper-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-paper-lg"
          >
            {renderItem ? (
              renderItem(item, idx)
            ) : (
              <div className="p-8">
                <h3 className="font-headline text-xl font-black uppercase tracking-tight text-ink mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-ink/60">
                  {item.desc}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
