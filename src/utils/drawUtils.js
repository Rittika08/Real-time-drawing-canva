export function drawPath(contextRef, path, pathColor, pathWidth, pathTool) {
  const ctx = contextRef.current;
  if (!ctx || path.length < 2) return;
  ctx.save();
  ctx.strokeStyle = pathColor;
  ctx.lineWidth = pathWidth;
  if (pathTool === "eraser") {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = pathWidth * 2;
  } else {
    ctx.globalCompositeOperation = "source-over";
  }
  ctx.beginPath();
  ctx.moveTo(path[0].x, path[0].y);
  for (let i = 1; i < path.length; i++) {
    ctx.lineTo(path[i].x, path[i].y);
  }
  ctx.stroke();
  ctx.restore();
}

export function redrawCanvas(contextRef, operations) {
  const ctx = contextRef.current;
  if (!ctx) return;
  // Clear canvas
  ctx.clearRect(
    0,
    0,
    ctx.canvas.width,
    ctx.canvas.height
  );
  // Redraw every operation
  operations.forEach((op) => {
    if (op.type === "draw") {
      drawPath(contextRef, op.path, op.color, op.strokeWidth, op.tool);
    }
  });
}
