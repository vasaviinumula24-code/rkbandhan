import { pages } from "../config";
import Shell from "../components/Shell.jsx";

export default function QuestionThreePage() {
  const close = pages.close;

  return (
    <Shell kicker={close.kicker} backTo="/question-two">
      <h1>{close.title}</h1>
      <p className="lead">{close.blessing}</p>
      <p className="prompt">{close.rakhiNote}</p>
    </Shell>
  );
}
