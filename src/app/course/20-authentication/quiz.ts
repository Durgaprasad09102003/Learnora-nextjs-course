const quiz = [
  {
    question: "Which concept hashes passwords with a salt?",
    options: ["bcrypt", "session", "HttpOnly", "JWT", "OAuth"],
    answer: "hashes passwords with a salt",
    term: "bcrypt",
  },
  {
    question: "Which concept associates requests with an identity?",
    options: ["JWT", "OAuth", "bcrypt", "session", "HttpOnly"],
    answer: "associates requests with an identity",
    term: "session",
  },
  {
    question: "Which concept blocks script reads of a cookie?",
    options: ["session", "HttpOnly", "JWT", "OAuth", "bcrypt"],
    answer: "blocks script reads of a cookie",
    term: "HttpOnly",
  },
  {
    question: "Which concept carries verifiable claims?",
    options: ["OAuth", "bcrypt", "session", "HttpOnly", "JWT"],
    answer: "carries verifiable claims",
    term: "JWT",
  },
  {
    question: "Which concept delegates access to a provider?",
    options: ["HttpOnly", "JWT", "OAuth", "bcrypt", "session"],
    answer: "delegates access to a provider",
    term: "OAuth",
  },
];

export default quiz;
