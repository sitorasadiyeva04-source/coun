import React, { useState } from "react";

const HiddenComponent = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4 py-6 px-6 bg-white rounded-2xl shadow-md max-w-sm w-full">
      <button
        onClick={() => setIsVisible((prev) => !prev)}
        className={`px-6 py-2.5 rounded-xl font-semibold text-white transition-all duration-200 active:scale-95 cursor-pointer shadow-sm ${
          isVisible
            ? "bg-slate-700 hover:bg-slate-800"
            : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        {isVisible ? "Скрыть" : "Показать секрет 👀"}
      </button>

      {isVisible && (
        <div className="w-full p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-center transition-all duration-200">
          <p className="text-sm font-semibold text-indigo-950">
            Секрет открыт! 🎉
          </p>
          <p className="text-xs text-indigo-700 mt-1">
            Этот блок появляется и скрывается через состояние <span className="font-mono font-semibold">useState</span>.
          </p>
        </div>
      )}
    </div>
  );
};

export default HiddenComponent;