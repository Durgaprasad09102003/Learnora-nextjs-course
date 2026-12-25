## Why this matters

Explain catalogue and distinguish wishlist from cart. First review **Mini projects**.

A cashier checks prices at the till. Send identifiers and quantities. Resolve current prices on the server and store integer minor units. Protect administration and restrict order reads to owners. Checkout is simulated.

## Concepts in practice

- **catalogue** lists available goods.
- **wishlist** saves purchase intentions.
- **cart** collects quantities.
- **checkout** creates an order.
- **order snapshot** preserves historical pricing.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/shop) and compare its first render with a reload. Record what changes.

**Summary** — catalogue lists available goods. Remember that order snapshot preserves historical pricing.

## Trace the implementation

Open **src/actions/shop.ts**. The client estimate is informational. At checkout use server-side prices. Persist the total so a later price change cannot rewrite past orders.

### Guided experiment

Cart subtotal — begin with **3**. Expect 4500 cents. Change one input, predict the next render and compare it with the result.

1. Show a two-decimal dollar amount.
2. Accept only integer quantities from 1 to 100.
