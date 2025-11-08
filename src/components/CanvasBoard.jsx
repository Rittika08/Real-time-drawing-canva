import React from "react";

const CanvasBoard = ({
  canvasRef,
  handleStartDrawing,
  handleDraw,
  handleStopDrawing,
  handleMouseMove,
}) => {
  return (
    <div className="flex-1 p-6">
      <canvas
        ref={canvasRef}
        onMouseDown={handleStartDrawing}
        onMouseMove={(e) => {
          handleDraw(e);
          handleMouseMove(e);
        }}
        onMouseUp={handleStopDrawing}
        onMouseLeave={handleStopDrawing}
        className="w-full h-full bg-white rounded-xl shadow-lg cursor-crosshair"
      />
    </div>
  );
};

export default CanvasBoard;
