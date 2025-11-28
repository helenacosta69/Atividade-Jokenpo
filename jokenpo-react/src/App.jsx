import { useState } from "react";
import "./App.css";

function App() {
  const opcoes = ["🪨", "📄", "✂️"]; // pedra, papel, tesoura

  const [jogador, setJogador] = useState("");
  const [pc, setPc] = useState("");
  const [resultado, setResultado] = useState("");
  const [placarJogador, setPlacarJogador] = useState(0);
  const [placarPc, setPlacarPc] = useState(0);

  function jogar(opcao) {
    setJogador(opcao);

    const pcEscolha = opcoes[Math.floor(Math.random() * 3)];
    setPc(pcEscolha);

    verificarResultado(opcao, pcEscolha);
  }

  function verificarResultado(j, c) {
    if (j === c) {
      setResultado("Empate!");
      return;
    }

    // Regras do Jokenpô
    if (
      (j === "🪨" && c === "✂️") ||
      (j === "✂️" && c === "📄") ||
      (j === "📄" && c === "🪨")
    ) {
      setResultado("Você venceu!");
      setPlacarJogador((p) => p + 1);
    } else {
      setResultado("Computador venceu!");
      setPlacarPc((p) => p + 1);
    }
  }

  function reiniciar() {
    setPlacarJogador(0);
    setPlacarPc(0);
    setJogador("");
    setPc("");
    setResultado("");
  }

  return (
    <div className="container">
      <h1>Jokenpô 🎮</h1>

      <div className="botoes">
        {opcoes.map((op) => (
          <button key={op} onClick={() => jogar(op)} className="opcao">
            {op}
          </button>
        ))}
      </div>

      <div className="info">
        <p>Você jogou: <strong>{jogador}</strong></p>
        <p>Computador jogou: <strong>{pc}</strong></p>
        <h2>{resultado}</h2>
      </div>

      <div className="placar">
        <p>Você: {placarJogador}</p>
        <p>Computador: {placarPc}</p>
      </div>

      <button className="reiniciar" onClick={reiniciar}>Reiniciar</button>
    </div>
  );
}

export default App;
