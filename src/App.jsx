import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const [num, setNum] = useState(12);
  const [type, setType] = useState("linear");
  const [gradients, setGradients] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const getHexColorCode = () => {
    const rgb = 255 * 255 * 255;
    const random = Math.random() * rgb;
    const int = Math.floor(random);
    const hexcode = int.toString(16);
    const colorHex = hexcode.padStart(6, "0");
    return `#${colorHex}`;
  };

  const generateGradient = () => {
    const colors = [];
    for (let i = 0; i < num; i++) {
      const color1 = getHexColorCode();
      const color2 = getHexColorCode();
      const degree = Math.floor(Math.random() * 360);
      const degreeString = `${degree}deg`;

      if (type === "linear") {
        colors.push({
          gradient: `linear-gradient(${degreeString}, ${color1}, ${color2})`,
          css: `background: linear-gradient(${degreeString}, ${color1}, ${color2});`,
        });
      } else if (type === "radial") {
        colors.push({
          gradient: `radial-gradient(circle, ${color1}, ${color2})`,
          css: `background: radial-gradient(circle, ${color1}, ${color2});`,
        });
      }
    }
    setGradients(colors);
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopiedIndex(index);
        toast.success("Copied to clipboard!");
        setTimeout(() => setCopiedIndex(null), 1500);
      })
      .catch(() => toast.error("Failed to copy!"));
  };

  useEffect(() => {
    generateGradient();
  }, [num, type]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <div className="w-full max-w-6xl space-y-6">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-2">
            🎨 Gradient Generator
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Generate beautiful linear and radial gradients instantly
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6 justify-center">
          <input
            type="number"
            min="1"
            value={num}
            onChange={(e) => setNum(Number(e.target.value))}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/4 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Number of gradients"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/4 focus:ring-2 focus:ring-blue-400 outline-none"
          >
            <option value="linear">Linear</option>
            <option value="radial">Radial</option>
          </select>

          <button
            onClick={generateGradient}
            className="px-6 py-2 bg-rose-500 text-white rounded-lg font-medium hover:bg-rose-600 transition w-full md:w-auto"
          >
            Generate
          </button>
        </div>

        {/* Gradient Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {gradients.map((item, index) => (
            <div
              key={index}
              className="relative h-48 rounded-xl shadow-lg overflow-hidden transition-transform hover:scale-105 cursor-pointer group"
              style={{ background: item.gradient }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition"></div>

              {/* CSS Text */}
              <p className="absolute bottom-12 left-3 text-xs text-white/90 line-clamp-2">
                {item.css}
              </p>

              {/* Copy Button */}
              <button
                className="bg-black/70 text-white text-sm px-3 py-1 rounded absolute bottom-3 right-3 hover:bg-black transition"
                onClick={() => copyToClipboard(item.css, index)}
              >
                {copiedIndex === index ? "Copied!" : "Copy"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={1500} hideProgressBar />
    </div>
  );
};

export default App;
