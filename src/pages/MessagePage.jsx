import { useNavigate } from "react-router-dom";
import { pages } from "../config";
import Shell, { PrimaryButton } from "../components/Shell.jsx";

export default function MessagePage() {
  const navigate = useNavigate();
  const copy = pages.message;

  return (
    <Shell kicker={copy.kicker}>
      <div className="hero-split">
        <div className="hero-copy">
          <h1>{copy.title}</h1>
          <p className="lead">{copy.body}</p>
          <p className="prompt">{copy.question}</p>
          <div className="actions">
            <PrimaryButton onClick={() => navigate("/photos")}>{copy.yesLabel}</PrimaryButton>
          </div>
        </div>
        <div className="video-wrap hero-video">
          <video controls playsInline src="/page-one.mp4">
            Your browser cannot play this video.
          </video>
        </div>
      </div>
    </Shell>
  );
}
