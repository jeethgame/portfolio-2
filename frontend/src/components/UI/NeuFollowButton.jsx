import React, { useState } from "react";

/**
 * NeuFollowButton Component
 * Supports interactive state toggles (Follow/Following) with soft neumorphic transition shadows.
 * This can be customized to act as a neo-brutalist hard-shadow button to align with 
 * your visual guidelines later!
 */
export default function NeuFollowButton({
  activeLabel = "Following",
  inactiveLabel = "Follow",
  className = "",
  onClick,
}) {
  const [following, setFollowing] = useState(false);

  const handleToggle = (e) => {
    setFollowing(!following);
    if (onClick) onClick(!following, e);
  };

  return (
    <button
      onClick={handleToggle}
      className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 select-none
        ${
          following
            ? "bg-green-100 text-green-600"
            : "bg-gray-100 text-gray-700"
        }
        shadow-[inset_4px_4px_8px_#d1d5db,inset_-4px_-4px_8px_#ffffff]
        hover:shadow-[4px_4px_8px_#d1d5db,-4px_-4px_8px_#ffffff]
        active:scale-[0.98]
        ${className}`}
    >
      {following ? activeLabel : inactiveLabel}
    </button>
  );
}
