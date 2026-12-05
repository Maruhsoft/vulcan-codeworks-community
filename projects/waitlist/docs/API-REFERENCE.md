# API Reference

**Author:** Vulcan CodeWorks

Local API base URL: `http://localhost:4000`.

## Health

`GET /api/health` returns `200 OK` when the API process is responding.

```json
{"success":true,"message":"Waitlist API is running."}
```

## Join waitlist

`POST /api/waitlist` — content type `application/json`.

Request:

```json
{"name":"Ada Lovelace","email":"ada@example.com"}
```

Success: `201 Created`. The response includes `success`, `message`, and a `data` object containing `id`, `name`, `email`, and `createdAt`.

Possible errors:

- `400 Bad Request`: invalid input; field errors are included.
- `409 Conflict`: email already exists.
- `429 Too Many Requests`: rate limit reached.
- `500 Internal Server Error`: unexpected server error.

There is deliberately no public endpoint to list all entries. Email addresses are personal data and must not be exposed to anonymous visitors.
