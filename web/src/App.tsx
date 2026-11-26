import { useEffect, useState } from "react";

export default function App() {
  const [health, setHealth] = useState<string>("a carregar...");

  useEffect(() => {
    fetch("/api/health")
      .then(r => r.json())
      .then(d => setHealth(JSON.stringify(d)));
  }, []);

  return <h1>Ombro Amigo — {health}</h1>;
}