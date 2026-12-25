## Why this matters

Explain document and distinguish collection from schema. First review **Forms and Server Actions**.

A document collection resembles folders of forms. SQL tables use rows and joins. MongoDB can embed or reference via ref and populate. Compile models once and reuse connection promises. Use Atlas or localhost as described in README.

## Concepts in practice

- **document** stores a record with nested fields.
- **collection** groups documents.
- **schema** defines casting and validation.
- **ObjectId** identifies a document.
- **index** speeds selected reads at a write cost.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/projects/students) and compare its first render with a reload. Record what changes.

**Summary** — document stores a record with nested fields. Remember that index speeds selected reads at a write cost.

## Trace the implementation

Open **src/models/Student.ts**. A valid identifier shape does not prove a document exists. The app uses a public UUID alongside MongoDB’s internal id.

### Guided experiment

Document shape — begin with **Ada**. Expect A document with name and grade. Change one input, predict the next render and compare it with the result.

1. Build a product document with a price in cents.
2. Validate the hexadecimal shape of an ObjectId.
