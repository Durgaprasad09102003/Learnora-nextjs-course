const quiz = [
  {
    question: "Which concept inserts validated input?",
    options: ["pagination", "create", "read", "update", "delete"],
    answer: "inserts validated input",
    term: "create",
  },
  {
    question: "Which concept queries matching records?",
    options: ["update", "delete", "pagination", "create", "read"],
    answer: "queries matching records",
    term: "read",
  },
  {
    question: "Which concept edits an existing record?",
    options: ["create", "read", "update", "delete", "pagination"],
    answer: "edits an existing record",
    term: "update",
  },
  {
    question: "Which concept removes a selected row?",
    options: ["delete", "pagination", "create", "read", "update"],
    answer: "removes a selected row",
    term: "delete",
  },
  {
    question: "Which concept bounds the visible result set?",
    options: ["read", "update", "delete", "pagination", "create"],
    answer: "bounds the visible result set",
    term: "pagination",
  },
];

export default quiz;
