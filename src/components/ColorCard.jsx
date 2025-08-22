import { useEffect, useState } from "react";
import "./ColorCard.css";

const COLORS = [
  "#ff7ab8ff", 
  "#a4381dff", 
  "#233a38ff", 
  "#3d5a80", 
  "#a663cc", 
];

export default function ColorCard() {
  const [clicks, setClicks] = useState(0);
  const [bg, setBg] = useState(COLORS[0]);

  useEffect(() => {
    setBg(COLORS[clicks % COLORS.length]);
  }, [clicks]);

  return (
    <article className="card" style={{ backgroundColor: bg }}>
      <h1 className="title">Contador de Colores</h1>
      <p className="subtitle">
        Clickeaste {clicks} {clicks === 1 ? "time" : "veces"}
      </p>
      <button className="btn" onClick={() => setClicks((c) => c + 1)}>
        Click Me!
      </button>
    </article>
  );
}
