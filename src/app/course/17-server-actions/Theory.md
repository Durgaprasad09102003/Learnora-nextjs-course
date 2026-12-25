## Why this matters

Explain FormData and distinguish use server from useActionState. First review **REST APIs**.

A receipt confirms a submitted form. Controlled fields mirror state. React Hook Form registers inputs and Zod parses values. Treat each action as publicly callable and check authorization before mutations. Revalidate related paths after writes.

## Concepts in practice

- **FormData** reads submitted named controls.
- **use server** marks remote server functions.
- **useActionState** retains the last action result.
- **useFormStatus** reads parent submission state.
- **useOptimistic** temporarily predicts a mutation result.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/register) and compare its first render with a reload. Record what changes.

**Summary** — FormData reads submitted named controls. Remember that useOptimistic temporarily predicts a mutation result.

## Trace the implementation

Open **src/actions/account.ts**. HTML required improves feedback but a direct request bypasses it. Parse every submitted field on the server before storing anything.

### Guided experiment

Name validation — begin with **Ada**. Expect Accept. Change one input, predict the next render and compare it with the result.

1. Reject more than 60 characters.
2. Normalize repeated whitespace.
