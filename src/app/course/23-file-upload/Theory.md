## Why this matters

Explain multipart and distinguish MIME from object URL. First review **Email verification**.

A gallery checks each delivery before hanging it. Inspect bytes and dimensions after enforcing size caps. XHR reports progress. Revoke old previews and authorize deletion. Keep Cloudinary signing keys on the server since serverless disks are temporary.

## Concepts in practice

- **multipart** separates fields and binary data.
- **MIME** declares a media type.
- **object URL** previews a browser blob.
- **signed upload** authorizes limited storage access.
- **object storage** persists files beyond server lifetimes.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/upload) and compare its first render with a reload. Record what changes.

**Summary** — multipart separates fields and binary data. Remember that object storage persists files beyond server lifetimes.

## Trace the implementation

Open **src/app/api/photo/route.ts**. A filename or MIME label is a hint. Limit incoming bytes and decoded pixel count before creating a clean image.

### Guided experiment

File budget — begin with **524288**. Expect Within limit. Change one input, predict the next render and compare it with the result.

1. Compute KiB from bytes.
2. Accept only PNG and JPEG MIME labels.
