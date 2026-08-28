import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { pages } from "../config";
import Shell, { PrimaryButton } from "../components/Shell.jsx";

export default function PhotosPage() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [askingDate, setAskingDate] = useState(false);
  const [birthDate, setBirthDate] = useState("");
  const [wrongDate, setWrongDate] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const copy = pages.photos;

  useEffect(() => {
    if (!unlocked || !videoRef.current) {
      return;
    }

    const playPromise = videoRef.current.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, [unlocked]);

  function handlePlayClick() {
    setWrongDate(false);
    setAskingDate(true);
  }

  function handleDateSubmit(event) {
    event.preventDefault();
    if (birthDate === copy.sisterBirthDate) {
      setWrongDate(false);
      setAskingDate(false);
      setUnlocked(true);
      return;
    }

    setWrongDate(true);
  }

  return (
    <Shell kicker={copy.kicker} backTo="/">
      <h1>{copy.title}</h1>
      <p className="lead">{copy.body}</p>

      {unlocked ? (
        <div className="video-wrap">
          <video ref={videoRef} controls playsInline src="/wahtup.mp4">
            Your browser cannot play this video.
          </video>
        </div>
      ) : (
        <div className="video-locked">
          <p>The video is ready. Press Play when you wish to watch it.</p>
        </div>
      )}

      {askingDate && !unlocked ? (
        <form className="date-form" onSubmit={handleDateSubmit}>
          <p className="prompt">{copy.dateTitle}</p>
          <p className="note">{copy.datePrompt}</p>
          <label className="date-label" htmlFor="sister-birth-date">
            Date of birth
            <input
              id="sister-birth-date"
              type="date"
              value={birthDate}
              onChange={(event) => {
                setBirthDate(event.target.value);
                setWrongDate(false);
              }}
              required
            />
          </label>
          {wrongDate ? <p className="date-error">{copy.dateWrong}</p> : null}
          <div className="actions">
            <PrimaryButton type="submit">{copy.dateSubmit}</PrimaryButton>
          </div>
        </form>
      ) : null}

      {!askingDate && !unlocked ? (
        <div className="actions">
          <PrimaryButton onClick={handlePlayClick}>{copy.playLabel}</PrimaryButton>
        </div>
      ) : null}

      {unlocked ? (
        <div className="actions">
          <PrimaryButton onClick={() => navigate("/question-one")}>{copy.nextLabel}</PrimaryButton>
        </div>
      ) : null}
    </Shell>
  );
}
