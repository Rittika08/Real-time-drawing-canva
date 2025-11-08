import { useRef, useEffect, useState } from "react";
import { drawPath, redrawCanvas } from "../utils/drawUtils";
import { broadcastEvent } from "../utils/websocketUtils";

const useDrawingLogic = (canvasRef) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState("brush");
  const [color, setColor] = useState("#000000");
  const [strokeWidth, setStrokeWidth] = useState(3);
  const [users, setUsers] = useState([]);
  const [myUserId, setMyUserId] = useState(null);
  const [operations, setOperations] = useState([]);
  const [undoneOps, setUndoneOps] = useState([]);
  const [remoteCursors, setRemoteCursors] = useState({});

  const contextRef = useRef(null);
  const currentPathRef = useRef([]);
  const operationIdRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    context.lineCap = "round";
    context.lineJoin = "round";
    contextRef.current = context;

    // Simulate user joining
    const userId = Math.random().toString(36).substr(2, 9);
    const userColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
    setMyUserId(userId);
    setUsers([
      { id: userId, name: "You", color: userColor },
      { id: "user2", name: "Alice", color: "hsl(200, 70%, 60%)" },
      { id: "user3", name: "Bob", color: "hsl(50, 70%, 60%)" },
    ]);
    // Resize canvas
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      redrawCanvas(contextRef, operations);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [canvasRef, operations]);

  const handleStartDrawing = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setIsDrawing(true);
    currentPathRef.current = [{ x, y }];
    broadcastEvent("draw_start", { x, y, color, strokeWidth, tool });
  };

  const handleDraw = (e) => {
    if (!isDrawing) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    currentPathRef.current.push({ x, y });
    // Draw locally
    drawPath(contextRef, currentPathRef.current, color, strokeWidth, tool);
    broadcastEvent("draw_move", { x, y });
  };

  const handleStopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (currentPathRef.current.length > 1) {
      const operation = {
        id: operationIdRef.current++,
        userId: myUserId,
        type: "draw",
        path: [...currentPathRef.current],
        color,
        strokeWidth,
        tool,
        timestamp: Date.now(),
      };
      setOperations((prev) => [...prev, operation]);
      setUndoneOps([]);
      broadcastEvent("draw_end", operation);
    }
    currentPathRef.current = [];
  };

  const handleUndo = () => {
    if (operations.length === 0) return;
    const lastOp = operations[operations.length - 1];
    setOperations((prev) => prev.slice(0, -1));
    setUndoneOps((prev) => [...prev, lastOp]);
    redrawCanvas(contextRef, operations.slice(0, -1));
    broadcastEvent("undo", { operationId: lastOp.id });
  };

  const handleRedo = () => {
    if (undoneOps.length === 0) return;
    const opToRedo = undoneOps[undoneOps.length - 1];
    setUndoneOps((prev) => prev.slice(0, -1));
    setOperations((prev) => [...prev, opToRedo]);
    redrawCanvas(contextRef, [...operations, opToRedo]);
    broadcastEvent("redo", { operationId: opToRedo.id });
  };

  const handleMouseMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    broadcastEvent("cursor_move", { x, y, userId: myUserId });
  };

  const handleClearCanvas = () => {
    setOperations([]);
    setUndoneOps([]);
    redrawCanvas(contextRef, []);
  };

  return {
    isDrawing,
    tool,
    setTool,
    color,
    setColor,
    strokeWidth,
    setStrokeWidth,
    users,
    myUserId,
    operations,
    undoneOps,
    canUndo: operations.length > 0,
    canRedo: undoneOps.length > 0,
    handleStartDrawing,
    handleDraw,
    handleStopDrawing,
    handleUndo,
    handleRedo,
    handleMouseMove,
    handleClearCanvas,
    redrawCanvas: () => redrawCanvas(contextRef, operations),
  };
};

export default useDrawingLogic;
