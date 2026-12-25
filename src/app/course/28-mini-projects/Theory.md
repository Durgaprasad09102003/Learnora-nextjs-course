## Why this matters

Explain todo and distinguish note from expense. First review **Performance and testing**.

Small workshops isolate individual skills. Choose the smallest persistence scope that survives your test. Try a reload, an invalid input and a keyboard-only flow. Compare local tools to authenticated records.

## Concepts in practice

- **todo** tracks completion.
- **note** retains free text.
- **expense** records a cost.
- **short link** maps a key to a destination.
- **weather panel** presents forecast data.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/projects) and compare its first render with a reload. Record what changes.

**Summary** — todo tracks completion. Remember that weather panel presents forecast data.

## Trace the implementation

Open **src/components/Notebook.tsx**. Use integer cents in financial applications. Floating-point rounding makes decimal totals unsuitable for a payment ledger.

### Guided experiment

Expense total — begin with **12,5**. Expect 17.00. Change one input, predict the next render and compare it with the result.

1. Compute the highest expense.
2. Count positive expenses.
