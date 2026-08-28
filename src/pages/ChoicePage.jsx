import { useState } from "react";
import Shell from "../components/Shell.jsx";

export default function ChoicePage({ kicker, title, prompt, options, onPick, backTo }) {
  const [picked, setPicked] = useState(null);

  return (
    <Shell kicker={kicker} backTo={backTo}>
      <h1>{title}</h1>
      <p className="lead">{prompt}</p>
      <div className="choices">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={picked === option.id ? "choice selected" : "choice"}
            onClick={() => {
              setPicked(option.id);
              window.setTimeout(() => onPick(option.id), 280);
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </Shell>
  );
}
