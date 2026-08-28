import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { pages } from "../config";
import Shell, { PrimaryButton } from "../components/Shell.jsx";

export default function QuestionTwoPage() {
  const navigate = useNavigate();
  const [picked, setPicked] = useState(null);
  const copy = pages.questionTwo;
  const choseSister = picked === "didi";

  return (
    <Shell kicker={copy.kicker} backTo="/question-one">
      <h1>{copy.title}</h1>
      <p className="lead">{copy.prompt}</p>
      <div className="choices">
        {copy.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={picked === option.id ? "choice selected" : "choice"}
            onClick={() => setPicked(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {picked && !choseSister ? <p className="date-error">error</p> : null}
      {choseSister ? (
        <div className="actions">
          <PrimaryButton onClick={() => navigate("/question-three")}>Next page</PrimaryButton>
        </div>
      ) : null}
    </Shell>
  );
}
