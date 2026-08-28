export const sisterName = "Your Didi";
export const brotherName = "Yaswanth";

// Inbox address used exactly as given. Do not change to Gmail.
export const sisterEmail = "vasaviinumula24@mail.com";
export const formSubmitUrl = `https://formsubmit.co/ajax/${sisterEmail}`;

export const pages = {
  message: {
    kicker: "Raksha Bandhan",
    title: `A message for you, ${brotherName}`,
    body: `I sent you a small message today. Please open it when you have a quiet minute.`,
    question: "Will you read it?",
    yesLabel: "Yes",
  },
  photos: {
    kicker: "Page 2 of 5",
    title: "Keep this as a memory",
    body: `I am giving you this video. Please keep it with care. When you watch it later, remember our home, our family, and the days we spent together.`,
    playLabel: "Play",
    dateTitle: "One small check first",
    datePrompt: "Please enter my date of birth. Use the calendar to choose the date.",
    dateSubmit: "Open the video",
    dateWrong: "That is not the right date. Please try again, with care.",
    nextLabel: "Next page",
    sisterBirthDate: "2007-03-24",
  },
  questionOne: {
    kicker: "Page 3 of 5",
    title: "A small question",
    prompt: `Do you remember that I used to remind you about studies, food, and coming home on time?`,
    options: [
      { id: "yes", label: "Yes, I remember" },
      { id: "sometimes", label: "Sometimes I remember" },
      { id: "now", label: "I understand it better now" },
    ],
  },
  questionTwo: {
    kicker: "Page 4 of 5",
    title: "One more question",
    prompt: "When you need advice, whose words do you think of first at home?",
    options: [
      { id: "didi", label: "My elder sister" },
      { id: "parents", label: "Our parents" },
      { id: "both", label: "Both, at different times" },
    ],
  },
  questionThree: {
    kicker: "Page 5 of 5",
    title: "Please write a short answer",
    prompt: `In one or two lines, what is one good habit you learned from me, ${sisterName}?`,
    placeholder: "Type your answer here",
    submitLabel: "Send my answer",
    sendingLabel: "Sending your answer…",
    sendOk: "Your answer was sent. Thank you for writing it.",
    sendFail:
      "Your answer could not be sent. Please check your internet and try again.",
    retryLabel: "Try sending again",
  },
  close: {
    title: "Thank you for reading this",
    blessing: `On this Raksha Bandhan, I pray for your health, good work, and a peaceful mind. I am proud to be your elder sister. I will stand by you, and I trust you will also look after our family with respect.`,
    rakhiNote: "Tie the rakhi with a calm heart. May this year be kind to you.",
  },
};
