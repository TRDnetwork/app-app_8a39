# API Documentation

This project includes a lightweight Express.js server to handle contact form submissions securely.

## Base URL

```
https://app-8a39.vercel.app
```

> During development: `http://localhost:3000`

## Health Check

### GET `/api/health`

Check if the server is running.

#### Response (200 OK)

```json
{
  "status": "ok",
  "timestamp": "2025-04-05T12:00:00.000Z"
}
```

## Contact Form

### POST `/api/contact`

Submit a message from the portfolio contact form.

#### Request Headers

```
Content-Type: application/json
```

#### Request Body

| Field      | Type   | Required | Description |
|-----------|--------|----------|-------------|
| `name`     | string | Yes      | Sender's full name |
| `email`    | string | Yes      | Valid email address |
| `message`  | string | Yes      | Message content |
| `honeypot` | string | No       | Must be empty (anti-spam) |

#### Success Response (200 OK)

```json
{
  "success": true
}
```

#### Error Responses

- **400 Bad Request** – Validation failed

```json
{
  "errors": [
    {
      "type": "field",
      "value": "",
      "msg": "Name is required",
      "path": "name",
      "location": "body"
    }
  ]
}
```

- **429 Too Many Requests** – Rate limit exceeded

```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

- **500 Internal Server Error** – Email send failed

```json
{
  "error": "Failed to send email"
}
```

#### Example cURL

```bash
curl -X POST https://app-8a39.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alex Rivera",
    "email": "alex@example.com",
    "message": "I love your work! Can we talk?",
    "honeypot": ""
  }'
```

## Security

- **Rate Limiting**: 5 requests per 15 minutes per IP
- **Input Sanitization**: Email normalization, trimming
- **Spam Protection**: Honeypot field validation
- **Secure Email**: Sent via Resend with verified domain

## Deployment

The server runs as a **Vercel Serverless Function**. The `server.js` file is automatically detected and deployed under `/api/*` routes.

Ensure these environment variables are set in Vercel:

```env
RESEND_API_KEY=your_resend_api_key
```

Logs are available in Vercel dashboard under "Functions" → `api-contact`.