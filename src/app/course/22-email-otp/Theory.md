## Why this matters

Explain SMTP and distinguish OTP from expiry. First review **Authorization**.

A temporary claim ticket expires. Nodemailer delivers a template. Generate random values on the server and store only digests. Consume a reset token atomically and invalidate sessions. Return neutral messages to avoid account discovery.

## Concepts in practice

- **SMTP** transports outgoing email.
- **OTP** confirms mailbox access once.
- **expiry** limits the validity window.
- **resend** replaces an earlier code.
- **rate limit** bounds attempts over time.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/verify-email) and compare its first render with a reload. Record what changes.

**Summary** — SMTP transports outgoing email. Remember that rate limit bounds attempts over time.

## Trace the implementation

Open **src/actions/account.ts**. The server compares a digest and expiry and consumes the matching record in one conditional update. Checking only the code shape proves nothing.

### Guided experiment

Expiry check — begin with **601**. Expect Expired. Change one input, predict the next render and compare it with the result.

1. Show remaining seconds without negative values.
2. Check the eight-digit OTP shape.
