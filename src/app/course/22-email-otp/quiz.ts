const quiz = [
  {
    question: "Which concept transports outgoing email?",
    options: ["expiry", "resend", "rate limit", "SMTP", "OTP"],
    answer: "transports outgoing email",
    term: "SMTP",
  },
  {
    question: "Which concept confirms mailbox access once?",
    options: ["SMTP", "OTP", "expiry", "resend", "rate limit"],
    answer: "confirms mailbox access once",
    term: "OTP",
  },
  {
    question: "Which concept limits the validity window?",
    options: ["resend", "rate limit", "SMTP", "OTP", "expiry"],
    answer: "limits the validity window",
    term: "expiry",
  },
  {
    question: "Which concept replaces an earlier code?",
    options: ["OTP", "expiry", "resend", "rate limit", "SMTP"],
    answer: "replaces an earlier code",
    term: "resend",
  },
  {
    question: "Which concept bounds attempts over time?",
    options: ["rate limit", "SMTP", "OTP", "expiry", "resend"],
    answer: "bounds attempts over time",
    term: "rate limit",
  },
];

export default quiz;
