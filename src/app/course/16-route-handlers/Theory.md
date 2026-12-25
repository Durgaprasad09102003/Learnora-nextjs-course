## Why this matters

Explain GET and distinguish POST from PUT. First review **Suspense and recovery**.

A registrar accepts standardized forms. Export verbs in route.ts. Request carries headers and JSON while NextRequest adds cookies and nextUrl. Return Response.json or NextResponse with 201 for creation and 400 for invalid data. See Postman guide.

## Concepts in practice

- **GET** reads a resource.
- **POST** creates a record.
- **PUT** replaces the editable representation.
- **PATCH** updates selected fields.
- **DELETE** removes a resource.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/projects/students) and compare its first render with a reload. Record what changes.

**Summary** — GET reads a resource. Remember that DELETE removes a resource.

## Trace the implementation

Open **src/services/students.ts**. A partial update should not overwrite omitted keys. Parse a narrow schema to prevent callers from setting owner fields.

### Guided experiment

HTTP verbs — begin with **POST**. Expect Create. Change one input, predict the next render and compare it with the result.

1. Map DELETE to removal.
2. Recognize partial and full updates.
