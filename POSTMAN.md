# Student API

Use http://localhost:3000 as the base. In Postman choose Body → raw → JSON and Content-Type application/json. Demo requests without a cookie access the classroom roster. Hosted requests require the learnora session cookie. Use the returned id in place of ID.

1. POST /api/students with {"name":"Ada","grade":8} → 201 {"name":"Ada","grade":8,"owner":"classroom","id":"ID"}
2. GET /api/students?q=Ada → 200 [{"name":"Ada","grade":8,"owner":"classroom","id":"ID"}]
3. GET /api/students/ID → 200 with the matching object.
4. PUT /api/students/ID with {"name":"Ada Lin","grade":9} → 200 {"message":"Updated"}
5. PATCH /api/students/ID with {"grade":10} → 200 {"message":"Updated"}
6. DELETE /api/students/ID → 200 {"message":"Deleted"}. Repeat for 404.
7. POST with {"grade":99} → 400 {"message":"Check name and grade"}.
