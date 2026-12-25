## Why this matters

Explain root layout and distinguish nested layout from children. First review **App Router**.

A picture frame stays while prints change. Place persistent controls in dashboard/layout and resettable controls in template. Separate root layouts in route groups require a full page load across roots.

## Concepts in practice

- **root layout** provides html and body.
- **nested layout** wraps only a subtree.
- **children** receives nested content.
- **template** remounts on segment changes.
- **shared layout** keeps state across sibling navigation.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/dashboard) and compare its first render with a reload. Record what changes.

**Summary** — root layout provides html and body. Remember that shared layout keeps state across sibling navigation.

## Trace the implementation

Open **src/app/dashboard/template.tsx**. Type in both fields before using the Settings link. A full browser reload destroys both drafts, so use Link to observe persistence.

### Guided experiment

Shared segment — begin with **dashboard/settings**. Expect dashboard. Change one input, predict the next render and compare it with the result.

1. Read the leaf segment.
2. Count nonempty route segments.
