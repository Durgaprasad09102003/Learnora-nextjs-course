## Why this matters

Explain create and distinguish read from update. First review **MongoDB and Mongoose**.

A class register changes one entry at a time. Filter by owner first then search, sort and paginate. Confirm deletion before sending the ID. Distinguish stale selections from successful writes.

## Concepts in practice

- **create** inserts validated input.
- **read** queries matching records.
- **update** edits an existing record.
- **delete** removes a selected row.
- **pagination** bounds the visible result set.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/projects/students) and compare its first render with a reload. Record what changes.

**Summary** — create inserts validated input. Remember that pagination bounds the visible result set.

## Trace the implementation

Open **src/app/projects/students/page.tsx**. Changing filters can shorten the list. Clamp the page index and use a stable sort before slicing.

### Guided experiment

Pagination — begin with **2**. Expect Kai, Ira. Change one input, predict the next render and compare it with the result.

1. Sort names before display.
2. Display only the first three names.
