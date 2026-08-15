import { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("bg-blue-500");

  const changeColor = (newColor) => {
    setColor(newColor);
  };

  return (
    <div
      className={`${color} min-h-screen flex items-center justify-center p-6 transition-colors duration-500`}
    >
      <div className="bg-white rounded-2xl shadow-2xl p-8 text-center w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Background Color Changer
        </h1>

        <p className="text-gray-600 mb-6">
          Click a button to change the background color.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => changeColor("bg-red-500")}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-3 rounded-lg transition"
          >
            Red
          </button>

          <button
            onClick={() => changeColor("bg-green-500")}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-3 rounded-lg transition"
          >
            Green
          </button>

          <button
            onClick={() => changeColor("bg-blue-500")}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-5 py-3 rounded-lg transition"
          >
            Blue
          </button>

          <button
            onClick={() => changeColor("bg-purple-500")}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold px-5 py-3 rounded-lg transition"
          >
            Purple
          </button>

          <button
            onClick={() => changeColor("bg-yellow-400")}
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold px-5 py-3 rounded-lg transition"
          >
            Yellow
          </button>
        </div>
      </div>
    </div>
  );
}

export default ColorChanger;
