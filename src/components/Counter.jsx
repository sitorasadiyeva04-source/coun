import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4 py-6 px-8 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-slate-800">Counter</h2>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xl w-11 h-11 rounded-xl shadow-sm transition cursor-pointer"
        >
          +
        </button>

        <span className="text-3xl font-bold text-slate-900 min-w-[3.5rem] text-center tabular-nums">
          {count}
        </span>

        <button
          onClick={() => setCount((prev) => prev - 1)}
          className="bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-bold text-xl w-11 h-11 rounded-xl shadow-sm transition cursor-pointer"
        >
          -
        </button>

        <button
          onClick={() => setCount(0)}
          className="bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 font-semibold text-base px-4 h-11 rounded-xl border border-slate-300 transition cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;