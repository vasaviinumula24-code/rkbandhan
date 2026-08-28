import { useNavigate } from "react-router-dom";
import { pages } from "../config";
import ChoicePage from "./ChoicePage.jsx";

export default function QuestionOnePage() {
  const navigate = useNavigate();
  const copy = pages.questionOne;

  return (
    <ChoicePage
      kicker={copy.kicker}
      title={copy.title}
      prompt={copy.prompt}
      options={copy.options}
      backTo="/photos"
      onPick={() => navigate("/question-two")}
    />
  );
}
