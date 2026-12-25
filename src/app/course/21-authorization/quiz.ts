const quiz = [
  {
    question: "Which concept requires authentication?",
    options: ["403", "RBAC", "ownership", "Proxy", "401"],
    answer: "requires authentication",
    term: "401",
  },
  {
    question: "Which concept denies an identified caller?",
    options: ["Proxy", "401", "403", "RBAC", "ownership"],
    answer: "denies an identified caller",
    term: "403",
  },
  {
    question: "Which concept grants permissions by role?",
    options: ["RBAC", "ownership", "Proxy", "401", "403"],
    answer: "grants permissions by role",
    term: "RBAC",
  },
  {
    question: "Which concept limits records to a principal?",
    options: ["401", "403", "RBAC", "ownership", "Proxy"],
    answer: "limits records to a principal",
    term: "ownership",
  },
  {
    question: "Which concept can redirect before rendering?",
    options: ["ownership", "Proxy", "401", "403", "RBAC"],
    answer: "can redirect before rendering",
    term: "Proxy",
  },
];

export default quiz;
