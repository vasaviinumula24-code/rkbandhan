import { useState } from "react";
import { pages } from "../config";
import { sendBrotherAnswer } from "../sendAnswer.js";
import Shell, { PrimaryButton } from "../components/Shell.jsx";

export default function QuestionThreePage() {
  const [answer, setAnswer] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState(null);
  const copy = pages.questionThree;
  const close = pages.close;

  async function submitAnswer(event) {
    event.preventDefault();
    const text = answer.trim();
    if (!text || sending) {
      return;
    }

    setSending(true);
    try {
      await sendBrotherAnswer(text);
      setSendStatus("ok");
      setDone(true);
    } catch {
      setSendStatus("fail");
      setDone(true);
    } finally {
      setSending(false);
    }
  }

  async function retrySend() {
    const text = answer.trim();
    if (!text || sending) {
      return;
    }

    setSending(true);
    try {
      await sendBrotherAnswer(text);
      setSendStatus("ok");
    } catch {
      setSendStatus("fail");
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <Shell kicker="Raksha Bandhan" backTo="/question-two">
        <h1>{close.title}</h1>
        <p className="lead">{close.blessing}</p>
        {answer.trim() ? (
          <blockquote className="his-answer">
            <p>Your words</p>
            <p>{answer.trim()}</p>
          </blockquote>
        ) : null}
        {sendStatus === "ok" ? <p className="send-ok">{copy.sendOk}</p> : null}
        {sendStatus === "fail" ? (
          <>
            <p className="send-fail">{copy.sendFail}</p>
            <div className="actions">
              <PrimaryButton onClick={retrySend} disabled={sending}>
                {sending ? copy.sendingLabel : copy.retryLabel}
              </PrimaryButton>
            </div>
          </>
        ) : null}
        <p className="prompt">{close.rakhiNote}</p>
      </Shell>
    );
  }

  return (
    <Shell kicker={copy.kicker} backTo="/question-two">
      <h1>{copy.title}</h1>
      <p className="lead">{copy.prompt}</p>
      <form className="answer-form" onSubmit={submitAnswer}>
        <textarea
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          placeholder={copy.placeholder}
          rows={4}
          required
          disabled={sending}
        />
        <div className="actions">
          <PrimaryButton type="submit" disabled={sending}>
            {sending ? copy.sendingLabel : copy.submitLabel}
          </PrimaryButton>
        </div>
      </form>
    </Shell>
  );
}
