import { useState } from "react";

export default function InputChange() {
  const [name, setName] = useState("");

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Введите своё имя..."
        className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <p className="text-xl font-semibold text-gray-500">
        {name.trim() ? `Salom, ${name}!` : "Жду имя..."}
      </p>
    </div>
  );
}