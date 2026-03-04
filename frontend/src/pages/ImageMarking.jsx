import { useRef, useState, useEffect } from "react";
import carImage from "../assets/car.svg";

const ImageMarking = () => {
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState("yellow");
  const [history, setHistory] = useState([]);

  const drawCarImage = (ctx) => {
    const img = new Image();
    img.src = carImage;
    img.onload = () => {
      ctx.drawImage(img, 40, 27, 380, 380);
    };
  };

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");
    drawCarImage(ctx); 
  }, []);

  const start = (e) => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    setDrawing(true);
  };

  const draw = (e) => {
    if (!drawing) return;
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
  };

  const stop = () => {
    setDrawing(false);
    setHistory([...history, canvasRef.current.toDataURL()]);
  };

  const undo = () => {
    const newHist = [...history];
    newHist.pop();
    setHistory(newHist);

    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, 800, 400);

    if (newHist.length > 0) {

      //Restore previous drawing state ,includes image + drawings
      const prevImg = new Image();
      prevImg.src = newHist[newHist.length - 1];
      prevImg.onload = () => ctx.drawImage(prevImg, 0, 0);
    } else {
      
      drawCarImage(ctx);
    }
  };

  const clear = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, 800, 400); // clear everything
    drawCarImage(ctx);             // redraw car image only
    setHistory([]);
  };

  const save = () => {
    const link = document.createElement("a");
    link.download = "car-marked.png";
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <div>
      <select onChange={(e) => setColor(e.target.value)}>
        <option value="yellow">Dent</option>
        <option value="red">Broken</option>
        <option value="green">Scratch</option>
      </select>
      <button onClick={undo}>Undo</button>
      <button onClick={clear}>Clear</button>
      <button onClick={save}>Save</button>
      <br /><br />
      <canvas
        ref={canvasRef}
        width="800"
        height="400"
        style={{ border: "1px solid black" }}
        onMouseDown={start}
        onMouseMove={draw}
        onMouseUp={stop}
      />
    </div>
  );
};

export default ImageMarking;