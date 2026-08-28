import { brotherName, formSubmitUrl, sisterName } from "./config";

export async function sendBrotherAnswer(answer) {
  const response = await fetch(formSubmitUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: brotherName,
      sister: sisterName,
      brother: brotherName,
      answer,
      message: answer,
      _subject: `Raksha Bandhan answer from ${brotherName}`,
      _captcha: "false",
    }),
  });

  if (!response.ok) {
    throw new Error("send-failed");
  }

  const data = await response.json().catch(() => ({}));
  if (data.success === false || data.success === "false") {
    throw new Error("send-failed");
  }
}
