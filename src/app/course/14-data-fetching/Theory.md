## Why this matters

Explain await and distinguish Promise.all from AbortController. First review **Images and fonts**.

Send independent errands out together. Server fetch keeps credentials private. Client requests need loading and cleanup. REST resources use URLs and verbs. Sequence dependent requests only and validate fallback data.

## Concepts in practice

- **await** pauses an async function.
- **Promise.all** joins concurrent tasks.
- **AbortController** cancels supported requests.
- **response.ok** indicates HTTP success.
- **Axios** rejects unsuccessful statuses by default.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/users) and compare its first render with a reload. Record what changes.

**Summary** — await pauses an async function. Remember that Axios rejects unsuccessful statuses by default.

## Trace the implementation

Open **src/app/users/page.tsx**. Fetch resolves for many HTTP errors. Inspect ok before parsing and avoid calling json on an empty 204 response.

### Guided experiment

HTTP success — begin with **204**. Expect Success. Change one input, predict the next render and compare it with the result.

1. Detect a missing resource.
2. Detect a retryable server response.
