import React, { useState } from "react";

const HoverCard = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex justify-center py-6">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`flex items-center justify-center rounded-xl text-white font-semibold select-none cursor-pointer transition-all duration-200 ${
          isHovered
            ? "bg-indigo-600 scale-110 w-64 h-40 text-lg shadow-xl"
            : "bg-slate-800 scale-100 w-56 h-36 text-base shadow-md"
        }`}
      >
        {isHovered ? "Привет! Ты навёл мышку!" : "Наведи на меня"}
      </div>
    </div>
  );
};

export default HoverCard;