import React, { useRef, useState, useEffect } from 'react';

function DrawingBoard() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#000000');
  const [isEraser, setIsEraser] = useState(false);
  const [brushSize, setBrushSize] = useState(2);
  const [eraserSize, setEraserSize] = useState(20);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    context.strokeStyle = isEraser ? '#FFFFFF' : color;
    context.lineWidth = isEraser ? eraserSize : brushSize;
    context.lineCap = 'round';
  }, [color, isEraser, brushSize, eraserSize]);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    context.beginPath();
    context.moveTo(
      e.nativeEvent.offsetX,
      e.nativeEvent.offsetY
    );
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    context.lineTo(
      e.nativeEvent.offsetX,
      e.nativeEvent.offsetY
    );
    context.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
  };

  const toggleEraser = () => {
    setIsEraser(!isEraser);
  };

  return (
    <div className="drawing-board">
      <div className="controls">
        <div className="size-controls">
          <label>
            Brush Size:
            <input 
              type="range" 
              min="1" 
              max="50" 
              value={brushSize}
              onChange={(e) => setBrushSize(parseInt(e.target.value))}
              disabled={isEraser}
            />
            {brushSize}px
          </label>
          <label>
            Eraser Size:
            <input 
              type="range" 
              min="10" 
              max="100" 
              value={eraserSize}
              onChange={(e) => setEraserSize(parseInt(e.target.value))}
              disabled={!isEraser}
            />
            {eraserSize}px
          </label>
        </div>
        <input 
          type="color" 
          value={color}
          onChange={(e) => setColor(e.target.value)}
          disabled={isEraser}
        />
        <button onClick={toggleEraser}>
          {isEraser ? 'Brush' : 'Eraser'}
        </button>
        <button onClick={clearCanvas}>Clear</button>
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseOut={stopDrawing}
      />
    </div>
  );
}

export default DrawingBoard;
