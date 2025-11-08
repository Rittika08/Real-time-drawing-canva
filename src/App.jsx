import React, { useRef } from "react";
import TopBar from "./components/TopBar.jsx";
import Toolbar from "./components/Toolbar.jsx";
import CanvasBoard from "./components/CanvasBoard.jsx";
import UsersPanel from "./components/UsersPanel.jsx";
import useDrawingLogic from "./hooks/useDrawingLogic.js";

const App = () => {
  const canvasRef = useRef(null);
  const {
    tool,
    setTool,
    color,
    setColor,
    strokeWidth,
    setStrokeWidth,
    users,
    myUserId,
    operations,
    handleUndo,
    handleRedo,
    handleStartDrawing,
    handleDraw,
    handleStopDrawing,
    handleMouseMove,
    handleClearCanvas,
    canUndo,
    canRedo,
  } = useDrawingLogic(canvasRef);

  return (
    <div className="flex h-screen bg-gray-50">
      <Toolbar
        tool={tool}
        setTool={setTool}
        handleUndo={handleUndo}
        handleRedo={handleRedo}
        color={color}
        setColor={setColor}
        strokeWidth={strokeWidth}
        setStrokeWidth={setStrokeWidth}
        canUndo={canUndo}
        canRedo={canRedo}
      />
      <div className="flex-1 flex flex-col">
        <TopBar onClear={handleClearCanvas} />
        <CanvasBoard
          canvasRef={canvasRef}
          handleStartDrawing={handleStartDrawing}
          handleDraw={handleDraw}
          handleStopDrawing={handleStopDrawing}
          handleMouseMove={handleMouseMove}
        />
      </div>
      <UsersPanel users={users} myUserId={myUserId} operations={operations} />
    </div>
  );
};

export default App;
