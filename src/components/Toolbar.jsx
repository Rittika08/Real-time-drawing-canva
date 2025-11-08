import React from "react";
import { Pencil, Eraser, Undo, Redo } from "lucide-react";

const Toolbar = ({
  tool,
  setTool,
  handleUndo,
  handleRedo,
  color,
  setColor,
  strokeWidth,
  setStrokeWidth,
  canUndo,
  canRedo,
}) => (
  <div className="w-20 bg-white shadow-lg flex flex-col items-center py-6 space-y-6">
    <div className="text-xs font-semibold text-gray-400 mb-2">TOOLS</div>
    <button
      onClick={() => setTool("brush")}
      className={`p-3 rounded-lg transition-all ${
        tool === "brush"
          ? "bg-blue-500 text-white shadow-md"
          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
      }`}
      title="Brush"
    >
      <Pencil size={20} />
    </button>
    <button
      onClick={() => setTool("eraser")}
      className={`p-3 rounded-lg transition-all ${
        tool === "eraser"
          ? "bg-blue-500 text-white shadow-md"
          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
      }`}
      title="Eraser"
    >
      <Eraser size={20} />
    </button>
    <div className="w-full border-t border-gray-200 my-2"></div>
    <button
      onClick={handleUndo}
      disabled={!canUndo}
      className="p-3 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      title="Undo"
    >
      <Undo size={20} />
    </button>
    <button
      onClick={handleRedo}
      disabled={!canRedo}
      className="p-3 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      title="Redo"
    >
      <Redo size={20} />
    </button>
    <div className="w-full border-t border-gray-200 my-2"></div>
    <div className="flex flex-col items-center space-y-2">
      <div className="text-xs text-gray-500">Color</div>
      <input
        type="color"
        value={color}
        onChange={e => setColor(e.target.value)}
        className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-200"
      />
    </div>
    <div className="flex flex-col items-center space-y-2">
      <div className="text-xs text-gray-500">Size</div>
      <input
        type="range"
        min={1}
        max={20}
        value={strokeWidth}
        onChange={e => setStrokeWidth(Number(e.target.value))}
        className="w-12 h-2"
        style={{ writingMode: "bt-lr", appearance: "slider-vertical" }}
      />
      <div className="text-xs font-mono text-gray-600">{strokeWidth}px</div>
    </div>
  </div>
);

export default Toolbar;
