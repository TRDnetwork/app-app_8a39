# API Documentation

This is a static site with no persistent backend. The following endpoints are available only when running the Node.js server for local development or enhanced deployments.

## Base URL
```
https://app_8a39.vercel.app/api
```

## Health Check
Monitor server status and availability.

### GET `/api/health`
**Description**: Returns health status of the API service  
**Authentication**: None required  
**Rate Limit**: 100 requests per hour per IP

#### Response
```json
{
  "status": "ok",
  "timestamp": "2023-12-07T12:34:56.789Z"
}
```

#### Example Request
```bash
curl https://app_8a39.vercel.app/api/health
```

#### Success Response (200 OK)
```json
{
  "status": "ok",
  "timestamp": "2023-12-07T12:34:56.789Z"
}
```

## Contact Form Submission
Process contact form submissions with validation and email delivery.

### POST `/api/contact`
**Description**: Submit contact form data with validation and spam protection  
**Authentication**: None required  
**Rate Limit**: 5 requests per 15 minutes per IP  
**Content-Type**: `application/json`

#### Request Body
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Sender's full name |
| `email` | string | Yes | Sender's email address |
| `message` | string | Yes | Message content |
| `honeypot` | string | No | Anti-spam field (must be empty) |

#### Example Request
```bash
curl -X POST https://app_8a39.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "message": "Hello! I'd like to discuss a project.",
    "honeypot": ""
  }'
```

#### Success Response (200 OK)
```json
{
  "success": true
}
```

#### Error Responses
**400 Bad Request** - Validation errors:
```json
{
  "errors": [
    {
      "msg": "Name is required",
      "param": "name",
      "location": "body"
    }
  ]
}
```

**400 Bad Request** - Honeypot triggered:
```json
{
  "errors": [
    {
      "msg": "Spam detected",
      "param": "honeypot",
      "location": "body"
    }
  ]
}
```

**429 Too Many Requests** - Rate limit exceeded:
```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

**500 Internal Server Error** - Email delivery failure:
```json
{
  "error": "Internal server error"
}
```

## Security Features
- **Rate Limiting**: Prevents abuse with 5-request limit per 15 minutes
- **Honeypot Field**: Hidden form field to detect automated spam bots
- **Input Validation**: Server-side validation using express-validator
- **Request Deduplication**: In-memory tracking of recent requests to block duplicates
- **Sanitization**: Email normalization and input trimming

## Deployment Notes
- The API server is optional for this static site
- When deployed to Vercel, API routes are automatically configured
- Environment variable required for email delivery:
  ```env
  RESEND_API_KEY=your_api_key_here
  ```
- Without the API key, form submissions will fail with 500 error
- For purely static deployment, remove server dependencies and disable API routes