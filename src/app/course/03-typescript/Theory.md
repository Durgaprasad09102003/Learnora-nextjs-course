## Why this matters

Explain interface and distinguish union from generic. First review **Environment setup**.

A shipping label describes what a box should contain. JavaScript runs after types are erased. TSX embeds markup in typed code. Parse API responses at runtime since static declarations cannot check incoming JSON.

## Concepts in practice

- **interface** describes an object contract.
- **union** permits one of several types.
- **generic** preserves type information across calls.
- **inference** derives a type from a value.
- **optional field** can be absent and may read as undefined.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/course/03-typescript) and compare its first render with a reload. Record what changes.

**Summary** — interface describes an object contract. Remember that optional field can be absent and may read as undefined.

## Trace the implementation

Open **src/app/course/03-typescript/examples/Example04.tsx**. A cast does not validate a response. Guard values before calling typed code. Optional properties still need a fallback.

### Guided experiment

Union guard — begin with **open**. Expect Valid. Change one input, predict the next render and compare it with the result.

1. Allow pending as a third status.
2. Narrow a numeric string to an integer or return Invalid.
