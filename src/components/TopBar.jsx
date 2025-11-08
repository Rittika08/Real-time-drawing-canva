import React from "react";

const TopBar = ({ onClear }) => (
  <div className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
    <div>
      <h1 className="text-2xl font-bold text-gray-800">Collaborative Canvas</h1>
      <p className="text-sm text-gray-500">Draw together in real-time</p>
    </div>
    {onClear && (
      <button
        onClick={onClear}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
      >
        Clear Canvas
      </button>
    )}
  </div>
);

export default TopBar;
